const express = require("express");
const router = express.Router();

const {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  getDepartmentStats,
} = require("../controllers/employeeController");

// GET ALL (with search, filter, sort, pagination)
// Example: GET /employees?search=rahul&department=IT&sortBy=salary&order=asc&page=1&limit=5
router.get("/", getAllEmployees);

// AGGREGATION: Department-wise stats
// GET /employees/stats/departments
router.get("/stats/departments", getDepartmentStats);

// GET BY ID
router.get("/:id", getEmployeeById);

// CREATE
router.post("/", addEmployee);

// UPDATE
router.put("/:id", updateEmployee);

// DELETE
router.delete("/:id", deleteEmployee);

module.exports = router;