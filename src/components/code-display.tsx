import React, { memo, useState } from 'react';
import { Highlight, type Language, themes } from 'prism-react-renderer';
import { Copy01Icon, SourceCodeIcon, Tick02Icon } from '@hugeicons/core-free-icons';
import { Icon } from '@/components/icon';

interface CodeDisplayProps {
  title?: string;
  code: string;
  language?: string;
  themeMode: 'light' | 'dark';
}

export const CodeDisplay = memo(function CodeDisplay({
  title,
  code,
  language = 'python',
  themeMode,
}: CodeDisplayProps) {
  const [copied, setCopied] = useState(false);

  const cleanCode = code
    ?.replace(/<pre><code[^>]*>/gi, '')
    ?.replace(/<\/code><\/pre>/gi, '')
    ?.trim();

  if (!cleanCode) return null;

  // Map unsupported custom languages (mdx/prolog) gracefully to Prism-supported tokens
  const prismLang = (
    language === 'mdx' ? 'sql' : language === 'prolog' ? 'python' : language || 'python'
  ) as Language;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cleanCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="prism-card">
      <div className="prism-card-head">
        <span className="prism-card-title">
          <Icon icon={SourceCodeIcon} size={14} />
          <span>{title || 'Code Example'}</span>
        </span>
        <div className="prism-card-actions">
          <span className="soft-pill-slate">{language}</span>
          <button
            type="button"
            className="prism-copy-btn"
            onClick={handleCopy}
            title="Copy code"
          >
            <Icon icon={copied ? Tick02Icon : Copy01Icon} size={12} />
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      <Highlight
        theme={themeMode === 'dark' ? themes.nightOwl : themes.nightOwlLight}
        code={cleanCode}
        language={prismLang}
      >
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} prism-pre`}
            style={{ ...style, backgroundColor: 'transparent' }}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })} className="prism-line">
                <span className="prism-ln">{i + 1}</span>
                <span className="prism-code-cell">
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
});
