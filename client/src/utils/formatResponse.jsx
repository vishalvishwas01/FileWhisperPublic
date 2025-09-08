const formatResponse = (text) => {
  if (!text) return "";

  // 1. Remove all asterisks
  let cleaned = text.replace(/\*/g, "").trim();

  // 2. Split into lines
  const lines = cleaned.split("\n").filter((line) => line.trim() !== "");

  return lines.map((line, idx) => {
    // Case A: "Header: value"
    const headerMatch = line.match(/^([^:]+):(.*)$/);
    if (headerMatch) {
      return (
        <p key={idx} className="mb-1">
          <strong>{headerMatch[1].trim()}:</strong>
          {headerMatch[2]}
        </p>
      );
    }

    // Case B: Numbered list ("1. Something")
    const numberMatch = line.match(/^\d+\.\s+(.*)$/);
    if (numberMatch) {
      return (
        <li key={idx} className="ml-5 list-decimal">
          {numberMatch[1]}
        </li>
      );
    }

    // Case C: Bulleted list ("- Something" or "• Something")
    const bulletMatch = line.match(/^[-•]\s+(.*)$/);
    if (bulletMatch) {
      return (
        <li key={idx} className="ml-5 list-disc">
          {bulletMatch[1]}
        </li>
      );
    }

    // Default: plain text line
    return (
      <p key={idx} className="mb-1">
        {line}
      </p>
    );
  });
};


export default formatResponse;