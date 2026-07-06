import { useEffect, useState } from "react";

function App() {
  const [employees, setEmployees] = useState([]);
  const [total, setTotal] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    position: "",
    salary: "",
  });

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");
  const [page, setPage] = useState(1);
  const limit = 5;

  const API_URL = "https://ems-mern-stack.onrender.com";

  // FETCH EMPLOYEES with query params
  const getEmployees = async () => {
    try {
      const params = new URLSearchParams({
        search,
        department,
        sortBy,
        order,
        page,
        limit,
      });
      const response = await fetch(`${API_URL}?${params}`);
      const data = await response.json();
      setEmployees(data.employees || []);
      setTotal(data.total || 0);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    getEmployees();
  }, [search, department, sortBy, order, page]);

  // HANDLE FORM INPUT
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ADD EMPLOYEE
  const addEmployee = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message);
        return;
      }
      setFormData({ name: "", email: "", department: "", position: "", salary: "" });
      setPage(1);
      getEmployees();
    } catch (error) {
      console.error("Error adding employee:", error);
    }
  };

  // DELETE EMPLOYEE — uses _id (MongoDB ObjectId)
  const deleteEmployee = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      getEmployees();
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      {/* ADD FORM */}
      <form onSubmit={addEmployee} className="form">
        <input type="text" name="name" placeholder="Employee Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <select name="department" value={formData.department} onChange={handleChange} required>
          <option value="">Select Department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Operations">Operations</option>
        </select>
        <input type="text" name="position" placeholder="Position" value={formData.position} onChange={handleChange} required />
        <input type="number" name="salary" placeholder="Salary" value={formData.salary} onChange={handleChange} required />
        <button type="submit">Add Employee</button>
      </form>

      {/* SEARCH, FILTER, SORT */}
      <div className="filters">
        <input type="text" placeholder="Search by name or position..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select value={department} onChange={(e) => { setDepartment(e.target.value); setPage(1); }}>
          <option value="">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Operations">Operations</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="createdAt">Sort by Date</option>
          <option value="salary">Sort by Salary</option>
          <option value="name">Sort by Name</option>
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>

      <p className="total-count">Total Employees: {total}</p>

      {/* EMPLOYEE CARDS */}
      <div className="employee-grid">
        {employees.length > 0 ? (
          employees.map((employee) => (
            <div key={employee._id} className="card">
              <h3>{employee.name}</h3>
              <p>📧 {employee.email}</p>
              <p>🏢 {employee.department}</p>
              <p>💼 {employee.position}</p>
              <p>💰 ₹{employee.salary}</p>
              <button className="delete-btn" onClick={() => deleteEmployee(employee._id)}>
                Delete
              </button>
            </div>
          ))
        ) : (
          <p>No employees found.</p>
        )}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1}>Prev</button>
          <span>Page {page} of {totalPages}</span>
          <button onClick={() => setPage((p) => Math.min(p + 1, totalPages))} disabled={page === totalPages}>Next</button>
        </div>
      )}
    </div>
  );
}

export default App;