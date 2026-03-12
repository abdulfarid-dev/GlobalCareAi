// modules/query/entityExtractor.service.js

export const extractQueryEntities = (query) => {

  const lowerQuery = query.toLowerCase();

  let treatment = null;
  let location = null;
  let intent = "general";

  // Treatment detection
  if (lowerQuery.includes("dental implant")) {
    treatment = "dental implant";
  }

  if (lowerQuery.includes("heart surgery")) {
    treatment = "heart surgery";
  }

  // Location detection
  if (lowerQuery.includes("delhi")) {
    location = "Delhi";
  }

  if (lowerQuery.includes("gurgaon")) {
    location = "Gurgaon";
  }

  // Intent detection
  if (lowerQuery.includes("cost") || lowerQuery.includes("price")) {
    intent = "cost inquiry";
  }

  if (lowerQuery.includes("best")) {
    intent = "recommendation";
  }

  return {
    treatment,
    location,
    intent
  };
};