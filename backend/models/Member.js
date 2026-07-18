const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    gender: { type: String, enum: ["male", "female", "other"], default: "male" },
    dob: { type: Date },
    address: { type: String, default: "" },
    emergencyContact: { type: String, default: "" },
    plan: { type: mongoose.Schema.Types.ObjectId, ref: "Plan" },
    joinDate: { type: Date, default: Date.now },
    membershipStartDate: { type: Date, default: Date.now },
    membershipEndDate: { type: Date },
    status: { type: String, enum: ["active", "inactive", "expired"], default: "active" },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Member", memberSchema);
