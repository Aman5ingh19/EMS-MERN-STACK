const Employee = require("../model/employeeSchema");


// GET ALL EMPLOYEES with Search, Filter, Sort, Pagination
const getAllEmployees = async (req, res) => {
  try {
    const { search, department, sortBy = "createdAt", order = "desc", page = 1, limit = 10 } = req.query;

    // Build query object (Filtering)
    const query = {};

    if (department) {
      query.department = department;
    }

    // Text Search (uses text index on name)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { position: { $regex: search, $options: "i" } },
      ];
    }

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Sorting
    const sortOrder = order === "asc" ? 1 : -1;
    const sortOption = { [sortBy]: sortOrder };

    // Execute query with filter, sort, pagination
    const employees = await Employee.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    const total = await Employee.countDocuments(query);

    res.status(200).json({
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      employees,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


// GET SINGLE EMPLOYEE
const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee Not Found" });
    }

    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


// ADD EMPLOYEE
const addEmployee = async (req, res) => {
  try {
    const { name, email, department, position, salary } = req.body;

    const newEmployee = await Employee.create({
      name,
      email,
      department,
      position,
      salary,
    });

    res.status(201).json({
      message: "Employee Added Successfully",
      employee: newEmployee,
    });
  } catch (error) {
    // Handle duplicate email (MongoDB unique index error)
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


// UPDATE EMPLOYEE
const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // runValidators ensures schema validation on update
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee Not Found" });
    }

    res.status(200).json({
      message: "Employee Updated Successfully",
      employee,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


// DELETE EMPLOYEE
const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee Not Found" });
    }

    res.status(200).json({ message: "Employee Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


// AGGREGATION: Department-wise salary stats
const getDepartmentStats = async (req, res) => {
  try {
    const stats = await Employee.aggregate([
      {
        $group: {
          _id: "$department",
          totalEmployees: { $sum: 1 },
          avgSalary: { $avg: "$salary" },
          maxSalary: { $max: "$salary" },
          minSalary: { $min: "$salary" },
        },
      },
      { $sort: { avgSalary: -1 } },
    ]);

    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


module.exports = {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  getDepartmentStats,
};
