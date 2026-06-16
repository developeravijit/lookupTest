const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: String,

    email: String,

    role: {
      type: String,
      enum: ["admin", "manager", "employee"],
    },

    departmentID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
    },

    salary: Number,
  },
  { timestamps: true, versionKey: false },
);

const User = mongoose.model("User", userSchema);
module.exports = User;
