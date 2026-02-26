export const detectIntent = (message) => {
  if (!message || typeof message !== "string") return "general";

  const text = message.toLowerCase().trim();

  // 🔹 Keyword dictionary
  const intentKeywords = {
    doctor: [
      "doctor",
      "dr",
      "specialist",
      "surgeon",
      "cardiologist",
      "neurologist",
      "oncologist",
      "orthopedic",
      "physician"
    ],
    hospital: [
      "hospital",
      "clinic",
      "medical center",
      "institute",
      "facility"
    ],
    pricing: [
      "cost",
      "price",
      "charges",
      "fees",
      "expense",
      "package",
      "budget"
    ],
    treatment: [
      "treatment",
      "surgery",
      "procedure",
      "therapy",
      "operation",
      "transplant",
      "care"
    ],
    general: [
      "process",
      "how",
      "what",
      "why",
      "medical tourism",
      "visa",
      "travel",
      "recovery"
    ]
  };

  // 🔹 Score based detection
  let scores = {
    doctor: 0,
    hospital: 0,
    pricing: 0,
    treatment: 0,
    general: 0
  };

  for (const intent in intentKeywords) {
    intentKeywords[intent].forEach(keyword => {
      if (text.includes(keyword)) {
        scores[intent]++;
      }
    });
  }

  // 🔹 Get highest score
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [topIntent, topScore] = sorted[0];

  // 🔹 If nothing matched → out_of_scope
  if (topScore === 0) {
    return "out_of_scope";
  }

  return topIntent;
};
