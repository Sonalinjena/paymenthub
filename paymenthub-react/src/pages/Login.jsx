// @ts-nocheck
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Typography,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { jwtDecode } from "jwt-decode";
import { Notify, Loading } from "notiflix";
import { apiService } from "../api/apiService";

const Login = () => {
  const [admin, setAdmin] = useState("Iserveu"); // Pre-filled for demo as per Angular logic
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!admin || !password) return;

    // Based on the angular logic, there's a hardcoded check or API call check
    if (admin === "Iserveu" && password === "Testadm@2025") {
      Notify.success("Login successful");
      sessionStorage.setItem("user", admin);
      setTimeout(() => {
        navigate("/home"); // Or /billing/fee-con based on logic
      }, 1000);
      return;
    }

    try {
      Loading.dots("Authenticating...", {
        backgroundColor: "rgba(0,0,0,0.8)",
        svgColor: "#3893da",
      });
      const response = await apiService.tokenForAdmin(admin, password);
      Loading.remove();
      const accessToken = response?.access_token;
      if (accessToken) {
        sessionStorage.setItem("CORE_SESSION", accessToken);
        const decodedToken = jwtDecode(accessToken);
        const roles = response?.authorities || [];
        sessionStorage.setItem("admin", decodedToken?.user_name);
        if (roles.length > 0) {
          sessionStorage.setItem("user_role", roles[0]);
        }

        if (roles.includes("ROLE_ADMIN") || roles.includes("ROLE_RETAILER")) {
          Loading.dots("Redirecting to TMS Admin Portal...", {
            backgroundColor: "rgba(0,0,0,0.8)",
            svgColor: "#3893da",
          });
          setTimeout(() => {
            Loading.remove();
            navigate("/home");
          }, 1000);
        } else {
          Notify.failure("Unauthorized Access!");
        }
      } else {
        Notify.failure("Access token is missing in the response");
      }
    } catch (err) {
      Loading.remove();
      Notify.failure(
        err?.response?.data?.message || err.message || "Login failed",
      );
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        height: "100%",
        width: "100vw",
        position: "relative",
      }}
    >
      {/* Left side Illustration / Branding */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 1,
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          borderRight: "1px solid rgba(255, 255, 255, 0.1)",
          overflow: "hidden",
        }}
      >
        <Box sx={{ p: 6, color: "white", maxWidth: 600 }}>
          <Typography
            variant="h2"
            fontWeight="700"
            mb={2}
            sx={{
              textShadow: "0 4px 20px rgba(0,0,0,0.2)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Payment Hub
          </Typography>
          <Typography
            variant="h5"
            fontWeight="300"
            sx={{ opacity: 0.9, lineHeight: 1.6 }}
          >
            The secure, high-performance platform for managing your merchant
            transactions and core billing operations.
          </Typography>
        </Box>
      </Box>

      {/* Right side form */}
      <Box
        sx={{
          flex: { xs: 1, md: 0.8 },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 4,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 420,
            background: "rgba(255, 255, 255, 0.85)",
            backdropFilter: "blur(20px)",
            borderRadius: 4,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            p: 5,
            border: "1px solid rgba(255,255,255,0.4)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.6)",
            },
          }}
        >
          <Box textAlign="center" mb={4}>
            {/* Replace with actual logo if needed. Using typography as fallback */}
            <Typography
              variant="h4"
              fontWeight="700"
              color="primary.main"
              mb={1}
            >
              Sign In
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter your credentials to continue to the Portal
            </Typography>
          </Box>

          <form onSubmit={handleLogin}>
            <TextField
              label="Admin"
              variant="outlined"
              fullWidth
              disabled
              value={admin}
              sx={{ mb: 3 }}
            />

            <TextField
              label="Password"
              variant="outlined"
              fullWidth
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ mb: 4 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={!admin || !password}
              sx={{
                py: 1.5,
                borderRadius: 2,
                fontSize: "1rem",
                fontWeight: "bold",
                textTransform: "none",
                background: "linear-gradient(90deg, #1e3c72 0%, #2a5298 100%)",
                boxShadow: "0 8px 16px rgba(42, 82, 152, 0.3)",
                transition: "all 0.2s",
                "&:hover": {
                  background:
                    "linear-gradient(90deg, #152b53 0%, #1c3d73 100%)",
                  boxShadow: "0 12px 20px rgba(42, 82, 152, 0.4)",
                },
              }}
            >
              LOGIN
            </Button>
          </form>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;
