# Employee Management System (EMS) - MERN Stack Project

A complete, high-performance Employee Management System built using the **MERN (MongoDB, Express, React, Node.js)** stack. This application implements professional database practices including robust schemas, field indexing, pagination, search, sorting, filtering, and aggregation.

---

## 🚀 Key Features & MongoDB Concepts Implemented

### 1. Database Connection & Environment Variables
* Safe database configuration using a `.env` environment file.
* Handles asynchronous mongoose connection with server-start deferred until a successful connection is established.

### 2. Robust Mongoose Schemas & Schema Validation
* Mongoose schema with built-in validation rules:
  * **Name**: Min-length of 2 characters, trimmed.
  * **Email**: Lowercased, trimmed, unique index constraint, and standard regex validation pattern.
  * **Department**: Restrictive `enum` constraint (`IT`, `HR`, `Finance`, `Marketing`, `Operations`).
  * **Salary**: Positive number restriction (`min: 0`).
  * **Timestamps**: Enabled automatic generation of `createdAt` and `updatedAt` properties.
* Strict validation error handling in controllers returning readable feedback.

### 3. Database Indexing
* **Unique Index**: Employs a unique database-level index on `email` to prevent duplication.
* **Regular Indexes**: Indexes on `department` and `salary` for speedier query results.
* **Text Index**: Text search index configured on employee fields.

### 4. Advanced Server-side Queries (Search, Filter, Sort, Pagination)
* **Search**: Fuzzy-text regex query search matching employee name/position.
* **Filter**: High-speed filtering by department category.
* **Sort**: Multi-direction dynamic ordering (e.g. by salary, name, date created).
* **Pagination**: Limit-based pagination (`page`, `limit`) keeping memory-footprint light.

### 5. MongoDB Aggregations
* Custom aggregation endpoint (`GET /employees/stats/departments`) utilizing pipeline stages:
  * `$group` to aggregate on departments.
  * `$avg`, `$max`, `$min`, `$sum` to compute salary parameters and headcounts automatically.

### 6. MVC Architecture & Middleware
* Fully separated concerns: `model`, `controllers`, `routes`, `middleware`, and frontend `src`.
* Custom `loggerMiddleware` to track HTTP methods and request endpoints.

---

## 📁 Project Structure

```text
EMS-with-database
├── EMS-backend
│   ├── controllers        # Request handling and database operations logic
│   ├── data               # Legacy dataset backups
│   ├── middleware         # Express loggers & helpers
│   ├── model              # Mongoose schemas and models
│   ├── routes             # API route handlers
│   ├── .env               # Private environment variables (excluded in .gitignore)
│   ├── .gitignore         # Node modules & env configurations
│   ├── index.js           # Server driver and database connection logic
│   └── package.json       # Backend dependencies
│
└── EMS-Frontend 
    ├── src
    │   ├── assets         # Static images/resources
    │   ├── App.css        # Default Vite aesthetics
    │   ├── App.jsx        # Single-Page UI and API integration 
    │   ├── index.css      # Core grid styling, filters, page pagination styles
    │   └── main.jsx       # React DOM entrypoint
    ├── index.html         # Application viewport setup
    └── package.json       # Frontend dependencies
```

---

## 🛠️ Step-by-Step Local Setup

### 1. Prerequisites
* Ensure both [Node.js](https://nodejs.org/en/) and a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) URI are available.

### 2. Backend Setup
1. Open a terminal in `EMS-backend`:
   ```bash
   cd EMS-backend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file inside the `EMS-backend` root with these values:
   ```env
   MONGO_URI=your_mongodb_atlas_connection_string
   PORT=5000
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal in `EMS-Frontend`:
   ```bash
   cd EMS-Frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the development server (runs by default on `http://localhost:5173`):
   ```bash
   npm run dev
   ```

---

## 📡 API Documentation & Endpoints

| Method | Endpoint | Description | Query Parameters |
| :--- | :--- | :--- | :--- |
| **GET** | `/employees` | Retrieve Paginated & Sorted Employees | `search`, `department`, `sortBy`, `order`, `page`, `limit` |
| **GET** | `/employees/:id` | Fetch Specific Employee details | *None* |
| **POST** | `/employees` | Create New Employee Record | *None (Requires JSON body)* |
| **PUT** | `/employees/:id` | Update Existing Employee Details | *None (Requires JSON body, runs validation)* |
| **DELETE**| `/employees/:id` | Delete Specific Employee | *None* |
| **GET** | `/employees/stats/departments` | Aggregate statistics for each department | *None (Outputs avg/max/min salaries & counts)* |

### Example JSON Payloads
#### POST `/employees`
```json
{
  "name": "Aman Singh",
  "email": "aman@example.com",
  "department": "IT",
  "position": "Software Engineer",
  "salary": 75000
}
```
