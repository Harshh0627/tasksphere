import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000" // json-server backend
});

// ---------- AUTH ----------
export const loginUser = async (username, password) => {
  const res = await API.get(`/users?username=${username}&password=${password}`);
  return res.data[0]; // return first matching user (if exists)
};

export const signupUser = async (userData) => {
  const res = await API.post("/users", userData);
  return res.data;
};

// ---------- EMPLOYEES ----------
export const getEmployees = async () => {
  const res = await API.get("/employees");
  return res.data;
};

export const getEmployeeById = async (id) => {
  const res = await API.get(`/employees/${id}`);
  return res.data;
};

export const addEmployee = async (employeeData) => {
  const res = await API.post("/employees", employeeData);
  return res.data;
};

export const updateEmployee = async (id, employeeData) => {
  const res = await API.patch(`/employees/${id}`, employeeData);
  return res.data;
};

export const deleteEmployee = async (id) => {
  await API.delete(`/employees/${id}`);
};

// ---------- EMPLOYEE TASKS ----------
export const getEmployeeTasks = async (id) => {
  const res = await API.get(`/employees/${id}`);
  return res.data;
};

export const updateEmployeeTask = async (id, updatedTasks) => {
  const res = await API.patch(`/employees/${id}`, { tasks: updatedTasks });
  return res.data;
};


export const addTaskToEmployee = async (employeeId, newTask) => {
  // Get existing employee
  const res = await API.get(`/employees/${employeeId}`);
  const employee = res.data;

  // Add new task
  const updatedTasks = [...(employee.tasks || []), newTask];
  const updateRes = await API.patch(`/employees/${employeeId}`, { tasks: updatedTasks });
  return updateRes.data;
};

export const removeTaskFromEmployee = async (employeeId, taskId) => {
  // Get existing employee
  const res = await API.get(`/employees/${employeeId}`);
  const employee = res.data;

  // Filter tasks
  const updatedTasks = (employee.tasks || []).filter((t) => t.taskId !== taskId);
  const updateRes = await API.patch(`/employees/${employeeId}`, { tasks: updatedTasks });
  return updateRes.data;
};


// ---------- REQUESTS ----------
export const getRequests = async () => {
  const res = await API.get("/requests");
  return res.data;
};

export const addRequest = async (requestData) => {
  const res = await API.post("/requests", requestData);
  return res.data;
};

// ---------- LOGS ----------
export const getLogs = async () => {
  const res = await API.get("/logs");
  return res.data;
};

export const addLog = async (logData) => {
  const res = await API.post("/logs", logData);
  return res.data;
};

// ---------- REQUESTS ----------
export const updateRequest = async (id, updatedData) => {
  const res = await API.patch(`/requests/${id}`, updatedData);
  return res.data;
};

export default API;
