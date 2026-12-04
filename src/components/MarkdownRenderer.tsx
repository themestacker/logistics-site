export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = (content || "").split(/\n\n+/);

  return (
    <div className="space-y-6 text-[#525866] leading-relaxed">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0D11] pt-6 border-t border-[#D4D8E0] first:border-t-0 first:pt-0 flex items-center gap-2.5"
            >
              <span className="w-2 h-2 bg-[#FF4F00] inline-block shrink-0" />
              {trimmed.replace(/^##\s+/, "")}
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="font-mono text-sm uppercase tracking-wider font-bold text-[#0B0D11]"
            >
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }

        const lines = trimmed.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("- "));
        if (isList) {
          return (
            <ul key={idx} className="space-y-2 text-sm sm:text-base border-l-2 border-[#FF4F00] pl-5">
              {lines.map((l, i) => (
                <li key={i} className="text-[#0B0D11]">
                  {l.trim().replace(/^-\s+/, "")}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-sm sm:text-base text-[#525866] whitespace-pre-line">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}
