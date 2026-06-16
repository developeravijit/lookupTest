const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  name: String,

  departmentID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department",
  },

  budget: Number,

  status: {
    type: String,
    enum: ["active", "completed"],
  },
});

const Project = mongoose.model("Project", projectSchema);
module.exports = Project;
