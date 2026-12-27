import React from 'react';

function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.slice(lastIdx, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`b-${keyIdx++}`} className="font-bold text-[#5E1622]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`i-${keyIdx++}`} className="italic text-[#2B1317]/90">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }
  return parts;
}

function stripHeadingBold(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('**') && trimmed.endsWith('**') && trimmed.length > 4) {
    return trimmed.slice(2, -2).trim();
  }
  return trimmed;
}

export const RichMarkdown: React.FC<{ content: string }> = ({ content }) => {
  const blocks = content
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="space-y-4 text-sm sm:text-base text-[#2B1317]/85 leading-relaxed">
      {blocks.map((block, idx) => {
        if (block.startsWith('###### ')) {
          return (
            <h6
              key={idx}
              className="text-xs sm:text-sm font-editorial font-semibold uppercase tracking-wider text-[#9C7228] pt-1"
            >
              {stripHeadingBold(block.slice(7))}
            </h6>
          );
        }
        if (block.startsWith('##### ')) {
          return (
            <h5
              key={idx}
              className="text-sm sm:text-base font-editorial font-bold text-[#7A1E2B] pt-1.5"
            >
              {stripHeadingBold(block.slice(6))}
            </h5>
          );
        }
        if (block.startsWith('#### ')) {
          return (
            <h4
              key={idx}
              className="text-base sm:text-lg font-editorial font-bold text-[#5E1622] pt-2"
            >
              {stripHeadingBold(block.slice(5))}
            </h4>
          );
        }
        if (block.startsWith('### ')) {
          return (
            <h3
              key={idx}
              className="text-lg sm:text-xl font-editorial font-bold text-[#5E1622] pt-2"
            >
              {stripHeadingBold(block.slice(4))}
            </h3>
          );
        }
        if (block.startsWith('## ')) {
          return (
            <h2
              key={idx}
              className="text-xl sm:text-2xl font-editorial font-bold text-[#5E1622] pt-2"
            >
              {stripHeadingBold(block.slice(3))}
            </h2>
          );
        }
        if (block.startsWith('# ')) {
          return (
            <h1
              key={idx}
              className="text-2xl sm:text-3xl font-editorial font-extrabold text-[#5E1622] pt-1"
            >
              {stripHeadingBold(block.slice(2))}
            </h1>
          );
        }

        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        const isOrdered = lines.length > 0 && lines.every((l) => /^\d+\.\s+/.test(l));
        if (isOrdered) {
          return (
            <ol key={idx} className="list-decimal pl-5 space-y-2 text-justify">
              {lines.map((line, li) => (
                <li key={li}>{renderInline(line.replace(/^\d+\.\s+/, ''))}</li>
              ))}
            </ol>
          );
        }

        const isUnordered = lines.length > 0 && lines.every((l) => /^[-*]\s+/.test(l));
        if (isUnordered) {
          return (
            <ul key={idx} className="list-disc pl-5 space-y-2 text-justify">
              {lines.map((line, li) => (
                <li key={li}>{renderInline(line.replace(/^[-*]\s+/, ''))}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-justify">
            {renderInline(lines.join(' '))}
          </p>
        );
      })}
    </div>
  );
};
