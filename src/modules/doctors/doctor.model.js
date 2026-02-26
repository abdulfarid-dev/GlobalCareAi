// import mongoose from "mongoose";

// const doctorSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   specialization: String,
//   experience: Number,
//   hospital: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Hospital"
//   },
//   profile: String
// }, { timestamps: true });

// export const Doctor = mongoose.model("Doctor", doctorSchema);



// -------------------
// --------------------



// const doctorSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   slug: { type: String },

//   specialization: String,
//   subSpecialities: [String],

//   experienceYears: Number,

//   hospital: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Hospital"
//   },

//   location: {
//     city: String,
//     state: String,
//     country: String
//   },

//   languagesSpoken: [String],

//   consultationFeeUSD: Number,

//   ratings: {
//     average: Number,
//     totalReviews: Number
//   },

//   profile: String,

//   status: {
//     type: String,
//     enum: ["active", "inactive", "pending"],
//     default: "active"
//   }

// }, { timestamps: true });

// -----refined


import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({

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

  specialization: {
    type: String,
    required: true,
    index: true
  },

  subSpecialities: [{
    type: String
  }],

  experienceYears: {
    type: Number,
    required: true
  },

  qualifications: [{
    type: String
  }],

  languagesSpoken: [{
    type: String
  }],

  hospital: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital",
    required: true
  },

  // location: {
  //   city: { type: String, index: true },
  //   state: String,
  //   country: { type: String, default: "India" }
  // },

  majorProcedures: [{
    type: String
  }],

  consultationFeeUSD: Number,

  ratings: {
    average: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 }
  },

  availableForInternationalPatients: {
    type: Boolean,
    default: true
  },

  profile: {
    type: String
  },

  status: {
    type: String,
    enum: ["active", "inactive", "pending"],
    default: "active"
  }

}, { timestamps: true });

export const Doctor = mongoose.model("Doctor", doctorSchema);