import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Divider,
  TextField
} from "@mui/material";
import { getEmployeeById, addTaskToEmployee, removeTaskFromEmployee, addLog } from "../../services/api";

function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  // Task form state
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [taskType, setTaskType] = useState("");

  useEffect(() => {
    const fetchEmployee = async () => {
      const data = await getEmployeeById(id);
      setEmployee(data);
    };
    fetchEmployee();
  }, [id]);

  if (!employee) return <Typography>Loading employee details...</Typography>;

  // Handle Add Task
  const handleAddTask = async () => {
    if (!title || !startDate || !endDate || !taskType) {
      alert("Please fill all fields");
      return;
    }

    const newTask = {
      taskId: `T${Date.now()}`,
      title,
      startDate,
      endDate,
      taskType,
      status: "assigned",
      elapsedDate: "",
      lapseReason: ""
    };

    const updated = await addTaskToEmployee(employee.id, newTask);
    setEmployee(updated);

    await addLog({
      timestamp: new Date().toISOString(),
      action: `Assigned new task '${title}' to ${employee.name} (ID: ${employee.id})`
    });

    setTitle("");
    setStartDate("");
    setEndDate("");
    setTaskType("");
  };

  // Handle Remove Task
  const handleRemoveTask = async (taskId, taskTitle) => {
    const updated = await removeTaskFromEmployee(employee.id, taskId);
    setEmployee(updated);

    await addLog({
      timestamp: new Date().toISOString(),
      action: `Deallocated task '${taskTitle}' from ${employee.name} (ID: ${employee.id})`
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        Employee Details
      </Typography>

      {/* Back button */}
      <Button variant="outlined" sx={{ mb: 2 }} onClick={() => navigate("/admin")}>
        ⬅ Back to Dashboard
      </Button>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6">{employee.name}</Typography>
          <Typography>ID: {employee.id}</Typography>
          <Typography>Position: {employee.position}</Typography>
        </CardContent>
      </Card>

      {/* Task Allocation Form */}
      <Typography variant="h5" gutterBottom>
        Assign New Task
      </Typography>
      <Card sx={{ mb: 3, p: 2 }}>
        <TextField
          label="Task Title"
          fullWidth
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          label="Start Date"
          type="date"
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <TextField
          label="End Date"
          type="date"
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
        <TextField
          label="Task Type"
          fullWidth
          margin="normal"
          value={taskType}
          onChange={(e) => setTaskType(e.target.value)}
        />
        <Button variant="contained" sx={{ mt: 2 }} onClick={handleAddTask}>
          Add Task
        </Button>
      </Card>

      {/* Task List */}
      <Typography variant="h5" gutterBottom>
        Assigned Tasks
      </Typography>
      <Grid container spacing={2}>
  {employee.tasks && employee.tasks.length > 0 ? (
    employee.tasks.map((task) => {
      // Effort Count Calculation
      let effortCount = "Not calculated";
      if (task.startDate && (task.elapsedDate || task.endDate)) {
        const start = new Date(task.startDate);
        const end = new Date(task.elapsedDate || task.endDate);
        const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        effortCount = `${diffDays * 9} hrs`;
      }

      return (
        <Grid item xs={12} key={task.taskId}>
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
              <Typography variant="body2" color="text.secondary">
                Task Type: {task.taskType}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Effort Count: {effortCount}
              </Typography>
              <Button
                variant="outlined"
                color="error"
                sx={{ mt: 2 }}
                onClick={() => handleRemoveTask(task.taskId, task.title)}
              >
                Deallocate Task
              </Button>
            </CardContent>
          </Card>
        </Grid>
      );
    })
  ) : (
    <Typography>No tasks assigned</Typography>
  )}
</Grid>

    </div>
  );
}

export default EmployeeDetails;
