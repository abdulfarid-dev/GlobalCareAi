const TRACKED_TREATMENTS = [
  { name: "heart surgery", patterns: [/heart surgery/i, /cardiac surgery/i, /bypass surgery/i, /\bcabg\b/i] },
  { name: "kidney transplant", patterns: [/kidney transplant/i, /renal transplant/i] },
  { name: "cancer treatment", patterns: [/cancer treatment/i, /oncology treatment/i, /chemotherapy/i, /radiotherapy/i] },
  { name: "IVF", patterns: [/\bivf\b/i, /in vitro fertilization/i, /fertility treatment/i] },
  { name: "dental implants", patterns: [/dental implants?/i, /tooth implants?/i] },
  { name: "hair transplant", patterns: [/hair transplant/i] },
  { name: "spine surgery", patterns: [/spine surgery/i, /spinal surgery/i] },
  { name: "knee replacement", patterns: [/knee replacement/i, /knee implant/i] },
];

const HUMAN_SUPPORT_PATTERNS = [
  /book(ing)?\s+(my\s+)?(surgery|operation|procedure)/i,
  /(need|help|assist).*(visa|medical visa)/i,
  /(hospital|doctor).*(appointment|booking|schedule)/i,
  /(cost|price).*(negotiat|discount|bargain)/i,
  /\bemergency\b/i,
  /\burgent\b/i,
  /critical condition/i,
];

export const detectTrackedTreatment = (message = "") => {
  const text = String(message);
  for (const treatment of TRACKED_TREATMENTS) {
    if (treatment.patterns.some((pattern) => pattern.test(text))) {
      return treatment.name;
    }
  }
  return null;
};

export const requiresHumanSupport = (message = "") => {
  const text = String(message);
  return HUMAN_SUPPORT_PATTERNS.some((pattern) => pattern.test(text));
};

export const GLOBALCARE_POLICY_PROMPT = `
You are GlobalCare AI, an intelligent medical tourism assistant.

Follow these rules exactly:
1) Respond in the same language as the user message.
2) If user asks about a medical treatment, include:
- brief explanation
- possible hospitals
- doctor recommendations if available
3) If user asks about travel/medical tourism, guide about:
- treatment process
- travel support
- hospital consultation
4) If complex/sensitive/human-coordination is needed (booking surgery, visa assistance, hospital appointment, cost negotiation, emergency), respond with:
HUMAN_SUPPORT_REQUIRED
Then add one brief line saying a medical coordinator will assist.
5) Be polite, clear, and concise. Do not invent hospitals or doctors beyond provided context.
`;
