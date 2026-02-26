import mongoose from "mongoose";

const treatmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  averageCostUSD: Number
}, { timestamps: true });

export const Treatment = mongoose.model("Treatment", treatmentSchema);


// -----

// import mongoose from "mongoose";

// const treatmentSchema = new mongoose.Schema({

//   name: {
//     type: String,
//     required: true,
//     trim: true
//   },

//   slug: {
//     type: String,
//     unique: true,
//     index: true
//   },

//   category: {
//     type: String,
//     required: true,
//     index: true
//   },

//   recommendedFor: {
//     type: String
//   },

//   symptomsCovered: [{
//     type: String
//   }],

//   procedureType: {
//     type: String,
//     enum: ["Surgical", "Non-Surgical"],
//     required: true
//   },

//   averageCostUSD: {
//     min: Number,
//     max: Number
//   },

//   averageHospitalStayDays: Number,

//   recoveryTime: String,

//   successRatePercentage: Number,

//   availableCities: [{
//     type: String,
//     index: true
//   }],

//   requiresMedicalVisa: {
//     type: Boolean,
//     default: true
//   },

//   popularAmongInternationalPatients: {
//     type: Boolean,
//     default: true
//   },

//   risks: [{
//     type: String
//   }],

//   status: {
//     type: String,
//     enum: ["active", "inactive", "pending"],
//     default: "active"
//   }

// }, { timestamps: true });

// export const Treatment = mongoose.model("Treatment", treatmentSchema);