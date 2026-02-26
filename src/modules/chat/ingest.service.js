import { Hospital } from "../hospitals/hospital.model.js";
import {Doctor} from "../doctors/doctor.model.js";
import { Knowledge } from "../knowledge/knowledge.model.js";
import { AiDocument } from "../../models/aiDocument.model.js";
import { createEmbedding } from "./embedding.service.js";


export const ingestHospitals = async () => {
  try {
    const hospitals = await Hospital.find();

    for (const hospital of hospitals) {

      // Combine important fields into structured text
     const content = `
Hospital Name: ${hospital.name}
Type: ${hospital.type || ""}
Location: ${hospital.location?.city || ""}, ${hospital.location?.state || ""}, ${hospital.location?.country || ""}
Specialties: ${hospital.specialties?.join(", ") || ""}
Accreditations: ${hospital.accreditations?.join(", ") || ""}
Established: ${hospital.establishedYear || ""}
Bed Capacity: ${hospital.bedCapacity || ""}
About: ${hospital.about || ""}
`.trim();
     // Create embedding
const embedding = await createEmbedding(content);

// Upsert with metadata
await AiDocument.findOneAndUpdate(
  { entityId: hospital._id, type: "hospital" },
  {
    type: "hospital",
    entityId: hospital._id,
    content,
    embedding,
    metadata: {
      city: hospital.location?.city,
      category: hospital.type
    }
  },
  { upsert: true, new: true }
);

console.log(`Embedded/Updated: ${hospital.name}`);
        }

    console.log("✅ Hospital ingestion completed");
  } catch (error) {
    console.error("❌ Ingestion Error:", error.message);
  }
};


// -----------------------------------------
// ----- Doctors Ingestion ---------------
// -----------------------------------------

export const ingestDoctors = async () => {
  try {

    const doctors = await Doctor.find().populate("hospital");

    for (const doctor of doctors) {

      // 🔎 Debug (remove later if working)
      console.log("Doctor:", doctor.name);
      console.log("Populated Hospital:", doctor.hospital);

      const content = `
    Doctor Name: ${doctor.name}
     Specialization: ${doctor.specialization}
        Experience: ${doctor.experienceYears || ""} years
       Hospital: ${doctor.hospital?.name || ""}
      City: ${doctor.hospital?.location?.city || ""}
     Languages: ${doctor.languagesSpoken?.join(", ") || ""}
    Consultation Fee (USD): ${doctor.consultationFeeUSD || ""}
   Profile: ${doctor.profile || ""}
   `.trim();

      const embedding = await createEmbedding(content);

      await AiDocument.findOneAndUpdate(
        { entityId: doctor._id, type: "doctor" },
        {
          type: "doctor",
          entityId: doctor._id,
          content,
          embedding,
          metadata: {
            city: doctor.hospital?.location?.city || null,
            specialization: doctor.specialization || null
          }
        },
        { upsert: true, returnDocument: "after" }
      );

      console.log(`✅ Embedded Doctor: ${doctor.name}`);
    }

    console.log("🎯 Doctor ingestion completed");

  } catch (error) {
    console.error("❌ Doctor Ingestion Error:", error.message);
  }
};




// -------------------------
// Knowledge Ingestion code 
// --------------------------




export const ingestKnowledge = async () => {
  try {
    const knowledgeDocs = await Knowledge.find({ status: "active" ,embedding: { $exists: false }});

    for (const doc of knowledgeDocs) {
      const content = `
      Title: ${doc.title}
      Category: ${doc.category}
      Country: ${doc.country}
      Content: ${doc.content}
      `;

      const embedding = await createEmbedding(content);

      await Knowledge.findByIdAndUpdate(doc._id, {
        embedding,
      });

      console.log(`Embedded Knowledge: ${doc.title}`);
    }

    console.log("Knowledge ingestion completed");
  } catch (error) {
    console.error(error);
  }
};


