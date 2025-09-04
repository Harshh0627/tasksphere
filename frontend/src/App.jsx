import { Routes, Route } from "react-router-dom";

// Auth
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/SignUp";

// Admin
import AdminDashboard from "./components/Admin/Dashboard";
import EmployeeDetails from "./components/Admin/EmployeeDetails";

// Employee
import EmployeeDashboard from "./components/Employee/Dashboard";

function App() {
  return (
    <Routes>
      {/* Default route → Login */}
      <Route path="/" element={<Login />} />

      {/* Signup */}
      <Route path="/signup" element={<Signup />} />

      {/* Admin routes */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/employee/:id" element={<EmployeeDetails />} />

      {/* Employee route */}
      <Route path="/employee/:id" element={<EmployeeDashboard />} />
    </Routes>
  );
}

export default App;
