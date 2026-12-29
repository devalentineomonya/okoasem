import React from 'react';
import { PastQuestion } from '@/types/course';
import { MathText } from '@/components/math-text';

interface Props {
  q: PastQuestion;
}

/**
 * Splits dense inline sub-parts like "(a) ... (b) ..." or "(i) ... (ii) ..." into readable stacked rows
 * whenever explicit `q.parts` are not already provided.
 */
function splitPromptIntoStemAndParts(text: string): { stem: string; autoParts: string[] } {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length > 1) {
    const partLines = lines.filter((l) => /^\([a-zivx]+\)/i.test(l));
    if (partLines.length >= 2) {
      const stemLines = lines.filter((l) => !/^\([a-zivx]+\)/i.test(l));
      return { stem: stemLines.join(' '), autoParts: partLines };
    }
  }

  // Detect inline "(a) ... (b) ..." or "(i) ... (ii) ..."
  const inlineParts = text.split(/\s+(?=\((?:[a-e]|i{1,3}|iv|v|vi)\)\s)/i);
  if (inlineParts.length >= 2) {
    const first = inlineParts[0].trim();
    if (/^\((?:[a-e]|i{1,3})\)/i.test(first)) {
      return { stem: '', autoParts: inlineParts.map((s) => s.trim()) };
    }
    return { stem: first, autoParts: inlineParts.slice(1).map((s) => s.trim()) };
  }

  return { stem: text, autoParts: [] };
}

export const StructuredQuestion: React.FC<Props> = ({ q }) => {
  const { stem, autoParts } = q.parts
    ? { stem: q.question, autoParts: q.parts }
    : splitPromptIntoStemAndParts(q.question);

  return (
    <div className="sq-wrap">
      {stem && (
        <p className="sq-stem">
          <MathText text={stem} />
        </p>
      )}

      {/* Clean Data Array Chips (e.g. customer ages or binning values) */}
      {q.dataChips && (
        <div className="sq-chips-box">
          <div className="sq-box-caption">{q.dataChips.label}</div>
          <div className="sq-chips-row">
            {q.dataChips.values.map((v, i) => (
              <span className="sq-chip" key={`${v}-${i}`}>
                {v}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Clean Structured Dataset Table (e.g. Transactions, Candy rows, Table 1, Coordinates) */}
      {q.dataTable && (
        <div className="sq-table-wrap">
          {q.dataTable.caption && <div className="sq-box-caption">{q.dataTable.caption}</div>}
          <table className="sq-table">
            <thead>
              <tr>
                {q.dataTable.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {q.dataTable.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((cell, j) => (
                    <td key={j} style={j === 0 ? { fontFamily: 'var(--font-mono)', fontWeight: 600 } : undefined}>
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Cleanly Spaced Sub-Question List */}
      {autoParts.length > 0 && (
        <div className="sq-parts">
          {autoParts.map((part, idx) => {
            const m = part.match(/^(\([a-z0-9ivx]+\)(?:\([a-z0-9ivx]+\))?)\s+([\s\S]+)$/i);
            return (
              <div className="sq-part-row" key={idx}>
                {m ? (
                  <>
                    <span className="sq-part-badge">{m[1]}</span>
                    <span className="sq-part-text">
                      <MathText text={m[2]} />
                    </span>
                  </>
                ) : (
                  <span className="sq-part-text">
                    <MathText text={part} />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
