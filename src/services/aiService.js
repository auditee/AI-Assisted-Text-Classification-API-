async function classifyText(text) {
  if (!text) return "unknown";

  if (text.toLowerCase().includes("terrible")) {
    return "negative";
  }

  if (text.toLowerCase().includes("good")) {
    return "positive";
  }

  return "neutral";
}

module.exports = { classifyText };
