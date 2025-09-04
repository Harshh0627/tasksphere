import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Card, CardContent, Typography } from "@mui/material";
import { loginUser } from "../../services/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const user = await loginUser(username, password);

      if (!user) {
        setError("Invalid credentials");
        return;
      }

      // Store user in localStorage (for session simulation)
      localStorage.setItem("user", JSON.stringify(user));

      // Redirect based on role
      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "employee") {
        // 👇 Use employeeId mapping
        if (!user.employeeId) {
          setError("Employee ID not linked in user data");
          return;
        }
        navigate(`/employee/${user.employeeId}`);
      }
    } catch (err) {
      setError("Login failed");
    }
  };

  return (
    <Card sx={{ maxWidth: 400, margin: "50px auto", p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Login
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
        {error && <Typography color="error">{error}</Typography>}
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleLogin}
        >
          Login
        </Button>
        <Button
          variant="text"
          fullWidth
          sx={{ mt: 1 }}
          onClick={() => navigate("/signup")}
        >
          Don’t have an account? Signup
        </Button>
      </CardContent>
    </Card>
  );
}

export default Login;
