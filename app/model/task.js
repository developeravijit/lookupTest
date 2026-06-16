const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,

  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  projectID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
  },

  status: {
    type: String,
    enum: ["pending", "completed"],
  },

  hoursWorked: Number,
});

const Task = mongoose.model("Task", taskSchema);
module.exports = Task;
