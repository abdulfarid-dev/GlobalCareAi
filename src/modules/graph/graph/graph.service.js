// modules/graph/graph.service.js

/**
 * Graph Traversal Algorithm
 * Purpose:
 * Find relationships between Treatment → Doctor → Hospital → Location
 */

export const graphTraversal = (entities, documents) => {

  const { treatment, location } = entities;

  let filteredDocs = documents;

  // STEP 1: Filter doctors by treatment specialization
  if (treatment) {
    filteredDocs = filteredDocs.filter(doc =>
      doc.content?.toLowerCase().includes(treatment.toLowerCase())
    );
  }

  // STEP 2: Filter hospitals by location
  if (location) {
    filteredDocs = filteredDocs.filter(doc =>
      doc.content?.toLowerCase().includes(location.toLowerCase())
    );
  }

  return filteredDocs;
};