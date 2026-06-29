const mongoose = require("mongoose");

const ideaSchema = new mongoose.Schema({
  userEmail: String,
  startupName: String,
  budget: Number,
  audience: String,
  idea: String,
  successScore: Number,
  marketPotential: Number,
  riskLevel: Number,
  growthChance: Number
}, { timestamps: true });

module.exports = mongoose.model("Idea", ideaSchema);