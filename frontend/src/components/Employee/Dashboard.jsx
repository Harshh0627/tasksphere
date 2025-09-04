import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  Grid,
  Divider
} from "@mui/material";
import { getEmployeeTasks, updateEmployeeTask, addRequest } from "../../services/api";

function EmployeeDashboard() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [request, setRequest] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      const data = await getEmployeeTasks(id);
      setEmployee(data);
    };
    fetchTasks();
  }, [id]);

  if (!employee) return <Typography>Loading tasks...</Typography>;

  // Handle mark complete
  const handleMarkComplete = async (taskId) => {
    const updatedTasks = employee.tasks.map((task) =>
      task.taskId === taskId ? { ...task, status: "completed" } : task
    );

    const updated = await updateEmployeeTask(employee.id, updatedTasks);
    setEmployee(updated);
  };

  // Handle update elapsed date + reason
  const handleUpdateElapsed = async (taskId, elapsedDate, reason) => {
    const updatedTasks = employee.tasks.map((task) =>
      task.taskId === taskId
        ? { ...task, elapsedDate, lapseReason: reason }
        : task
    );

    const updated = await updateEmployeeTask(employee.id, updatedTasks);
    setEmployee(updated);
  };

  // Handle raise request
  const handleRaiseRequest = async () => {
    if (!request) {
      alert("Please write a request message");
      return;
    }

    const newRequest = {
      employeeId: employee.id,
      message: request,
      status: "open",
      timestamp: new Date().toISOString()
    };

    await addRequest(newRequest);
    alert("Request submitted successfully!");
    setRequest("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        Employee Dashboard (ID: {employee.id})
      </Typography>

      <Typography variant="h6" gutterBottom>
        Welcome {employee.name}
      </Typography>

      {/* Task List */}
      <Grid container spacing={2}>
        {employee.tasks && employee.tasks.length > 0 ? (
          employee.tasks.map((task) => (
            <Grid item xs={12} md={6} key={task.taskId}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{task.title}</Typography>
                  <Typography>
                    Start: {task.startDate} | End: {task.endDate}
                  </Typography>
                  <Typography>Status: {task.status}</Typography>
                  <Typography>
                    Elapsed Date: {task.elapsedDate || "Not filled"}
                  </Typography>
                  <Typography>
                    Reason: {task.lapseReason || "N/A"}
                  </Typography>
                  <Divider sx={{ my: 1 }} />

                  {/* Elapsed Date input */}
                  <TextField
                    label="Elapsed Date"
                    type="date"
                    fullWidth
                    margin="normal"
                    InputLabelProps={{ shrink: true }}
                    value={task.elapsedDate || ""}
                    onChange={(e) =>
                      handleUpdateElapsed(task.taskId, e.target.value, task.lapseReason || "")
                    }
                  />

                  {/* Reason input (only relevant if elapsed date filled) */}
                  <TextField
                    label="Reason (if lapsed)"
                    fullWidth
                    margin="normal"
                    value={task.lapseReason || ""}
                    onChange={(e) =>
                      handleUpdateElapsed(task.taskId, task.elapsedDate || "", e.target.value)
                    }
                  />

                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 1 }}
                    onClick={() => handleMarkComplete(task.taskId)}
                    disabled={task.status === "completed"}
                  >
                    {task.status === "completed" ? "Completed" : "Mark Complete"}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography>No tasks assigned</Typography>
        )}
      </Grid>

      {/* Raise Request */}
      <div style={{ marginTop: "40px" }}>
        <Typography variant="h5" gutterBottom>
          Raise a Request
        </Typography>
        <TextField
          label="Enter your request"
          multiline
          rows={3}
          fullWidth
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          margin="normal"
        />
        <Button variant="outlined" onClick={handleRaiseRequest}>
          Submit Request
        </Button>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
