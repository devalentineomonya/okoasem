import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathTextProps {
  text: string;
  className?: string;
}

function renderBoldAndCode(segment: string, keyPrefix: string): React.ReactNode {
  const pieces = segment.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return pieces.map((p, idx) => {
    if (p.startsWith('**') && p.endsWith('**')) {
      return <strong key={`${keyPrefix}-b-${idx}`}>{p.slice(2, -2)}</strong>;
    }
    if (p.startsWith('`') && p.endsWith('`')) {
      return (
        <code className="inline-code" key={`${keyPrefix}-c-${idx}`}>
          {p.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{p}</React.Fragment>;
  });
}

/**
 * Renders plain text mixed with inline `$...$`, display `$$...$$` LaTeX via KaTeX,
 * plus `**bold**` and `` `code` `` spans cleanly across the entire app.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);

  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          const tex = part.slice(2, -2).trim();
          const html = katex.renderToString(tex, {
            displayMode: true,
            throwOnError: false,
            strict: false,
          });
          return (
            <span
              key={i}
              className="katex-block-wrap"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        if (part.startsWith('$') && part.endsWith('$')) {
          const tex = part.slice(1, -1).trim();
          const html = katex.renderToString(tex, {
            displayMode: false,
            throwOnError: false,
            strict: false,
          });
          return <span key={i} dangerouslySetInnerHTML={{ __html: html }} />;
        }
        return <React.Fragment key={i}>{renderBoldAndCode(part, `s-${i}`)}</React.Fragment>;
      })}
    </span>
  );
};

/**
 * Renders a study bullet or model-answer line with automatic clean lead-in highlighting
 * (e.g. "OLTP (POS Checkout DB): ..." → bold label + relaxed body text).
 */
export const RichLine: React.FC<{ text: string }> = ({ text }) => {
  const trimmed = text.trim();
  // Match a clean lead-in before ":" that isn't inside a formula or SQL/Prolog clause
  const match = trimmed.match(/^([^:$]{2,52}):\s+([\s\S]+)$/);
  if (match && !trimmed.startsWith('SELECT ') && !trimmed.includes(':-')) {
    const [, lead, rest] = match;
    return (
      <span>
        <strong className="rich-lead">{lead}:</strong> <MathText text={rest} />
      </span>
    );
  }
  return <MathText text={trimmed} />;
};

export const MathFormula: React.FC<{ tex: string }> = ({ tex }) => {
  const cleaned = tex.replace(/^\$\$|\$\$$/g, '').replace(/^\$|\$$/g, '').trim();
  const isLatex = cleaned.includes('\\') || cleaned.includes('^') || cleaned.includes('_');
  if (!isLatex && !tex.includes('$')) {
    return <span>{tex}</span>;
  }
  const html = katex.renderToString(cleaned, {
    displayMode: true,
    throwOnError: false,
    strict: false,
  });
  return <span className="katex-formula-display" dangerouslySetInnerHTML={{ __html: html }} />;
};
