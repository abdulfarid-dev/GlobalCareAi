// modules/recommendation/ranking.service.js

/**
 * Normalize values to 0–1 scale
 */
const normalizeExperience = (years) => {
  const MAX_EXP = 30; // assume 30 years max
  return Math.min(years / MAX_EXP, 1);
};

const normalizeRating = (rating) => {
  const MAX_RATING = 5;
  return Math.min(rating / MAX_RATING, 1);
};

const normalizeCost = (cost) => {
  const MAX_COST = 5000; // adjust based on treatment
  return 1 - Math.min(cost / MAX_COST, 1);
};

/**
 * Calculate final recommendation score
 */
export const calculateHospitalScore = (doc) => {
  try {
    const similarity = doc.score || 0;

    const experienceScore = normalizeExperience(doc.experience || 0);
    const ratingScore = normalizeRating(doc.rating || 0);
    const costScore = normalizeCost(doc.cost || 0);

    const finalScore =
      0.40 * similarity +
      0.25 * experienceScore +
      0.20 * ratingScore +
      0.15 * costScore;

    return {
      ...doc,
      finalScore: Number(finalScore.toFixed(3)),
    };

  } catch (error) {
    console.error("Ranking Error:", error.message);
    return doc;
  }
};


/**
 * Rank hospital results
 */
export const rankHospitals = (documents = []) => {
  try {

    const scoredDocs = documents.map((doc) =>
      calculateHospitalScore(doc)
    );

    const rankedResults = scoredDocs.sort(
      (a, b) => b.finalScore - a.finalScore
    );

    return rankedResults;

  } catch (error) {
    console.error("Ranking Service Error:", error.message);
    return documents;
  }
};