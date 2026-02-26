// import mongoose from "mongoose";

// const hospitalSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     location: String,
//     country: String,
//     specialties: [String],
//     description: String,
//   },
//   { timestamps: true }
// );

// export const Hospital = mongoose.model("Hospital", hospitalSchema);


// -------------------------
// -------------------


import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
    trim: true
  },

  slug: {
    type: String,
    unique: true,
    index: true
  },

  type: {
    type: String,
    enum: ["Multi-Specialty", "Super-Specialty"],
    required: true
  },

  accreditations: [{
    type: String
  }],

  specialties: [{
    type: String
  }],

  establishedYear: Number,

  bedCapacity: Number,

  location: {
    address: String,
    city: { type: String, index: true },
    state: String,
    country: { type: String, default: "India" }
  },

  internationalPatientServices: {
    visaAssistance: { type: Boolean, default: false },
    airportPickup: { type: Boolean, default: false },
    translatorService: { type: Boolean, default: false },
    accommodationSupport: { type: Boolean, default: false }
  },

  averageTreatmentCostRangeUSD: {
    min: Number,
    max: Number
  },

  emergencyServices: {
    type: Boolean,
    default: false
  },

  ratings: {
    average: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 }
  },

  contact: {
    phone: String,
    email: String,
    website: String
  },

  about: {
    type: String
  },

  status: {
    type: String,
    enum: ["active", "inactive", "pending"],
    default: "active"
  }

}, { timestamps: true });

export const Hospital = mongoose.model("Hospital", hospitalSchema);