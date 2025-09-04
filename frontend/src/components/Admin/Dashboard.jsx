import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Typography,
  Divider
} from "@mui/material";
import { getEmployees, getLogs, addLog, getRequests, updateRequest } from "../../services/api";

function AdminDashboard() {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [logs, setLogs] = useState([]);
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [filterStart, setFilterStart] = useState("");
  const [filterEnd, setFilterEnd] = useState("");


  useEffect(() => {
    const fetchData = async () => {
      try {
        const empData = await getEmployees();
        setEmployees(empData || []);

        const logData = await getLogs();
        setLogs(logData || []);

        const reqData = await getRequests();
        setRequests(reqData || []);
      } catch (err) {
        setError("Failed to load data. Is backend running?");
      }
    };
    fetchData();
  }, []);

  const handleViewDetails = (emp) => {
    addLog({
      timestamp: new Date().toISOString(),
      action: `Viewed details of ${emp.name} (ID: ${emp.id})`
    });
    navigate(`/admin/employee/${emp.id}`);
  };

  const handleResolveRequest = async (reqId) => {
    await updateRequest(reqId, { status: "resolved" });
    setRequests(requests.map((r) => (r.id === reqId ? { ...r, status: "resolved" } : r)));
    addLog({
      timestamp: new Date().toISOString(),
      action: `Resolved request ID ${reqId}`
    });
  };

  const filtered = employees.filter(
    (emp) =>
      emp.name?.toLowerCase().includes(search.toLowerCase()) ||
      String(emp.id).includes(search)
  );

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>

      {error && <Typography color="error">{error}</Typography>}

      {/* Search Bar */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <TextField
          label="Search Employees"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
        />
        <Button variant="contained">Search</Button>
      </div>

      {/* Employee Cards */}
      <Grid container spacing={2}>
        {filtered.length > 0 ? (
          filtered.map((emp) => (
            <Grid key={emp.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{emp.name}</Typography>
                  <Typography color="text.secondary">ID: {emp.id}</Typography>
                  <Typography color="text.secondary">
                    {emp.position || "No position"}
                  </Typography>
                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => handleViewDetails(emp)}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography>No employees found.</Typography>
        )}
      </Grid>

      {/* Requests Section */}
      <div style={{ marginTop: "40px" }}>
        <Typography variant="h5" gutterBottom>
          Employee Requests
        </Typography>
        <Divider sx={{ mb: 2 }} />
        {requests.length > 0 ? (
          requests.map((req) => (
            <Card key={req.id} sx={{ mb: 2 }}>
              <CardContent>
                <Typography>
                  <strong>Employee ID:</strong> {req.employeeId}
                </Typography>
                <Typography>
                  <strong>Message:</strong> {req.message}
                </Typography>
                <Typography>
                  <strong>Status:</strong> {req.status}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {new Date(req.timestamp).toLocaleString()}
                </Typography>
                {req.status === "open" && (
                  <Button
                    variant="contained"
                    sx={{ mt: 1 }}
                    onClick={() => handleResolveRequest(req.id)}
                  >
                    Mark as Resolved
                  </Button>
                )}
              </CardContent>
            </Card>
          ))
        ) : (
          <Typography color="text.secondary">No requests yet.</Typography>
        )}
      </div>

      {/* Logs Section */}
      <div style={{ marginTop: "40px" }}>
        <Typography variant="h5" gutterBottom>
          Activity Logs
        </Typography>
        <Divider sx={{ mb: 2 }} />
        {logs.length > 0 ? (
          logs.map((log, index) => (
            <Typography key={index}>
              [{new Date(log.timestamp).toLocaleString()}] - {log.action}
            </Typography>
          ))
        ) : (
          <Typography color="text.secondary">No logs recorded yet.</Typography>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
