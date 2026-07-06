const mongoose = require("mongoose");

// Schema with validation, enum, index, and timestamps
const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Employee name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,           // Index: unique index on email
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    department: {
      type: String,
      required: [true, "Department is required"],
      enum: {
        values: ["IT", "HR", "Finance", "Marketing", "Operations"],
        message: "{VALUE} is not a valid department",
      },
    },
    position: {
      type: String,
      required: [true, "Position is required"],
      trim: true,
    },
    salary: {
      type: Number,
      required: [true, "Salary is required"],
      min: [0, "Salary cannot be negative"],
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields automatically
  }
);

// Index for faster search/filter/sort queries
employeeSchema.index({ department: 1 });
employeeSchema.index({ salary: 1 });
employeeSchema.index({ name: "text" }); // Text index for search

// Export the Model
const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
