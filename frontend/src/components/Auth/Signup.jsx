import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  MenuItem
} from "@mui/material";
import { signupUser, addEmployee } from "../../services/api";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      if (!username || !password) {
        setError("All fields are required");
        return;
      }

      if (role === "employee") {
        // generate a unique employeeId (timestamp based for simplicity)
        const employeeId = Date.now();

        // create employee record
        await addEmployee({
          id: employeeId,
          name: username,
          position: "New Joiner",
          tasks: []
        });

        // create user record with employeeId mapping
        await signupUser({
          username,
          password,
          role,
          employeeId
        });
      } else {
        // admin signup → only user entry
        await signupUser({
          username,
          password,
          role
        });
      }

      navigate("/");
    } catch (err) {
      setError("Signup failed");
    }
  };

  return (
    <Card sx={{ maxWidth: 400, margin: "50px auto", p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Signup
        </Typography>
        <TextField
          label="Username"
          fullWidth
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <TextField
          select
          label="Role"
          fullWidth
          margin="normal"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <MenuItem value="employee">Employee</MenuItem>
          <MenuItem value="admin">Admin</MenuItem>
        </TextField>
        {error && <Typography color="error">{error}</Typography>}
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleSignup}
        >
          Signup
        </Button>
      </CardContent>
    </Card>
  );
}

export default Signup;
