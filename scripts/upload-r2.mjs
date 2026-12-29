#!/usr/bin/env node
/**
 * Zero-dependency Cloudflare R2 uploader (AWS Signature V4 over Node fetch + crypto).
 * Uploads all .mp4 and .jpg files from public/videos/ to s3://<R2_BUCKET>/<R2_PREFIX>/<file>.
 *
 * Usage (in another shell with your R2 keys exported, or in .env.r2):
 *   export R2_ACCOUNT_ID="..."
 *   export R2_ACCESS_KEY_ID="..."
 *   export R2_SECRET_ACCESS_KEY="..."
 *   export R2_BUCKET="okoasem-videos"
 *   export R2_PUBLIC_URL="https://pub-xxxx.r2.dev"   # optional, for summary links
 *   node scripts/upload-r2.mjs
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Load .env.r2 if present (shell env vars take precedence)
const envFile = path.join(rootDir, '.env.r2');
if (fs.existsSync(envFile)) {
  for (const rawLine of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

const accountId = process.env.R2_ACCOUNT_ID;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const bucket = process.env.R2_BUCKET;
const prefix = (process.env.R2_PREFIX || 'videos').replace(/^\/+|\/+$/g, '');
const publicUrl = (process.env.R2_PUBLIC_URL || '').replace(/\/+$/, '');
const sourceDir = path.resolve(rootDir, process.env.VIDEO_SRC_DIR || 'public/videos');

const missing = [
  ['R2_ACCOUNT_ID', accountId],
  ['R2_ACCESS_KEY_ID', accessKeyId],
  ['R2_SECRET_ACCESS_KEY', secretAccessKey],
  ['R2_BUCKET', bucket],
].filter(([, v]) => !v);

if (missing.length > 0) {
  console.error(`Missing required env vars: ${missing.map(([k]) => k).join(', ')}`);
  console.error('Export them in your shell or place them in study-hub/.env.r2');
  process.exit(1);
}

if (!fs.existsSync(sourceDir)) {
  console.error(`Video directory not found: ${sourceDir}`);
  process.exit(1);
}

const files = fs
  .readdirSync(sourceDir)
  .filter((f) => /\.(mp4|webm|jpg|jpeg|png|webp)$/i.test(f))
  .sort();

if (files.length === 0) {
  console.log(`No video/poster files found in ${sourceDir}`);
  process.exit(0);
}

const sha256Hex = (data) => crypto.createHash('sha256').update(data).digest('hex');
const hmac = (key, data) => crypto.createHmac('sha256', key).update(data).digest();

function contentTypeFor(name) {
  const ext = path.extname(name).toLowerCase();
  if (ext === '.mp4') return 'video/mp4';
  if (ext === '.webm') return 'video/webm';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  return 'application/octet-stream';
}

function encodeRfc3986(str) {
  return encodeURIComponent(str).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
}

async function uploadFile(fileName) {
  const fullPath = path.join(sourceDir, fileName);
  const body = fs.readFileSync(fullPath);
  const key = prefix ? `${prefix}/${fileName}` : fileName;
  const host = `${accountId}.r2.cloudflarestorage.com`;
  const canonicalUri = `/${encodeRfc3986(bucket)}/${key.split('/').map(encodeRfc3986).join('/')}`;

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const region = 'auto';
  const service = 's3';

  const payloadHash = sha256Hex(body);
  const contentType = contentTypeFor(fileName);
  const cacheControl = 'public, max-age=31536000, immutable';

  const canonicalHeaders =
    `cache-control:${cacheControl}\n` +
    `content-type:${contentType}\n` +
    `host:${host}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`;
  const signedHeaders = 'cache-control;content-type;host;x-amz-content-sha256;x-amz-date';

  const canonicalRequest = [
    'PUT',
    canonicalUri,
    '',
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = hmac(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex');

  const authorization =
    `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, ` +
    `SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const url = `https://${host}${canonicalUri}`;
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      Host: host,
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
      Authorization: authorization,
    },
    body,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Upload failed for ${key}: HTTP ${res.status} ${res.statusText}\n${errText}`);
  }

  const sizeMb = (body.length / (1024 * 1024)).toFixed(2);
  console.log(`✓ Uploaded ${key} (${sizeMb} MB)${publicUrl ? ` -> ${publicUrl}/${key}` : ''}`);
}

console.log(`Uploading ${files.length} file(s) from ${sourceDir} to R2 bucket "${bucket}"...`);
for (const f of files) {
  await uploadFile(f);
}

console.log('\nDone!');
if (publicUrl) {
  console.log(`Set this in Cloudflare Workers/Pages build env:\n  VITE_VIDEO_BASE_URL=${publicUrl}`);
}
