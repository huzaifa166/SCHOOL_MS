import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
  CircularProgress,
} from "@mui/material";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function FitnessProfile() {
  const navigate = useNavigate();

  // ============================================
  // STATE
  // ============================================

  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    height: "",
    currentWeight: "",
    targetWeight: "",
    fitnessGoal: "",
    activityLevel: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  // ============================================
  // GET TOKEN
  // ============================================

  const getToken = () => {
    return localStorage.getItem("token");
  };

  // ============================================
  // LOAD EXISTING PROFILE
  // ============================================

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = getToken();

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await fetch(
          "http://localhost:5000/api/fitness/profile",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          const profile = data.profile;

          setFormData({
            age: profile.age || "",
            gender: profile.gender || "",
            height: profile.height || "",
            currentWeight:
              profile.currentWeight || "",
            targetWeight:
              profile.targetWeight || "",
            fitnessGoal:
              profile.fitnessGoal || "",
            activityLevel:
              profile.activityLevel || "",
          });
        } else if (response.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      } catch (error) {
        console.error(
          "Failed to load fitness profile:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  // ============================================
  // INPUT CHANGE
  // ============================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ============================================
  // SAVE PROFILE
  // ============================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);

    setMessage({
      type: "",
      text: "",
    });

    try {
      const token = getToken();

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/fitness/profile",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            age: Number(formData.age),
            gender: formData.gender,
            height: Number(formData.height),
            currentWeight: Number(
              formData.currentWeight
            ),
            targetWeight: Number(
              formData.targetWeight
            ),
            fitnessGoal: formData.fitnessGoal,
            activityLevel:
              formData.activityLevel,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
          return;
        }

        throw new Error(
          data.message ||
            "Failed to save fitness profile"
        );
      }

      setMessage({
        type: "success",
        text: "Fitness profile saved successfully!",
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      console.error(
        "Save fitness profile error:",
        error
      );

      setMessage({
        type: "error",
        text: error.message,
      });
    } finally {
      setSaving(false);
    }
  };

  // ============================================
  // LOADING
  // ============================================

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress color="success" />
      </Box>
    );
  }

  // ============================================
  // UI
  // ============================================

  return (
    <Box
      sx={{
        maxWidth: 850,
        mx: "auto",
        pb: 5,
      }}
    >
      {/* BACK BUTTON */}

      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/dashboard")}
        sx={{
          mb: 3,
          color: "#16a34a",
        }}
      >
        Back to Dashboard
      </Button>

      {/* HEADER */}

      <Box
        sx={{
          mb: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 1,
          }}
        >
          <Box
            sx={{
              width: 50,
              height: 50,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#dcfce7",
              color: "#16a34a",
            }}
          >
            <FitnessCenterIcon />
          </Box>

          <Typography
            variant="h4"
            fontWeight="700"
          >
            Fitness Profile
          </Typography>
        </Box>

        <Typography color="text.secondary">
          Tell us about yourself so FitnessZone can
          personalize your fitness journey.
        </Typography>
      </Box>

      {/* ALERT */}

      {message.text && (
        <Alert
          severity={message.type}
          sx={{
            mb: 3,
            borderRadius: 2,
          }}
        >
          {message.text}
        </Alert>
      )}

      {/* FORM */}

      <Card
        sx={{
          borderRadius: 3,
          boxShadow:
            "0 8px 30px rgba(0,0,0,0.08)",
        }}
      >
        <CardContent
          sx={{
            p: {
              xs: 3,
              md: 4,
            },
          }}
        >
          <Box
            component="form"
            onSubmit={handleSubmit}
          >
            {/* BASIC INFORMATION */}

            <Typography
              variant="h6"
              fontWeight="700"
              sx={{ mb: 3 }}
            >
              Basic Information
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                },
                gap: 2,
                mb: 4,
              }}
            >
              <TextField
                fullWidth
                label="Age"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                required
                inputProps={{
                  min: 10,
                  max: 100,
                }}
              />

              <TextField
                select
                fullWidth
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <MenuItem value="male">
                  Male
                </MenuItem>

                <MenuItem value="female">
                  Female
                </MenuItem>

                <MenuItem value="other">
                  Other
                </MenuItem>
              </TextField>
            </Box>

            {/* BODY INFORMATION */}

            <Typography
              variant="h6"
              fontWeight="700"
              sx={{ mb: 3 }}
            >
              Body Information
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr 1fr",
                },
                gap: 2,
                mb: 4,
              }}
            >
              <TextField
                fullWidth
                label="Height (cm)"
                name="height"
                type="number"
                value={formData.height}
                onChange={handleChange}
                required
                inputProps={{
                  min: 50,
                  max: 250,
                }}
              />

              <TextField
                fullWidth
                label="Current Weight (kg)"
                name="currentWeight"
                type="number"
                value={formData.currentWeight}
                onChange={handleChange}
                required
                inputProps={{
                  min: 20,
                  max: 300,
                  step: "0.1",
                }}
              />

              <TextField
                fullWidth
                label="Target Weight (kg)"
                name="targetWeight"
                type="number"
                value={formData.targetWeight}
                onChange={handleChange}
                required
                inputProps={{
                  min: 20,
                  max: 300,
                  step: "0.1",
                }}
              />
            </Box>

            {/* FITNESS GOAL */}

            <Typography
              variant="h6"
              fontWeight="700"
              sx={{ mb: 3 }}
            >
              Fitness Goal
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                },
                gap: 2,
                mb: 4,
              }}
            >
              <TextField
                select
                fullWidth
                label="Fitness Goal"
                name="fitnessGoal"
                value={formData.fitnessGoal}
                onChange={handleChange}
                required
              >
                <MenuItem value="lose_weight">
                  Lose Weight
                </MenuItem>

                <MenuItem value="gain_weight">
                  Gain Weight
                </MenuItem>

                <MenuItem value="build_muscle">
                  Build Muscle
                </MenuItem>

                <MenuItem value="maintain_weight">
                  Maintain Weight
                </MenuItem>

                <MenuItem value="improve_fitness">
                  Improve Fitness
                </MenuItem>
              </TextField>

              <TextField
                select
                fullWidth
                label="Activity Level"
                name="activityLevel"
                value={formData.activityLevel}
                onChange={handleChange}
                required
              >
                <MenuItem value="sedentary">
                  Sedentary
                </MenuItem>

                <MenuItem value="light">
                  Lightly Active
                </MenuItem>

                <MenuItem value="moderate">
                  Moderately Active
                </MenuItem>

                <MenuItem value="active">
                  Active
                </MenuItem>

                <MenuItem value="very_active">
                  Very Active
                </MenuItem>
              </TextField>
            </Box>

            {/* SUBMIT */}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={saving}
              sx={{
                py: 1.5,
                borderRadius: 2,
                bgcolor: "#16a34a",
                fontSize: "1rem",
                fontWeight: 600,

                "&:hover": {
                  bgcolor: "#15803d",
                },
              }}
            >
              {saving ? (
                <CircularProgress
                  size={25}
                  sx={{ color: "white" }}
                />
              ) : (
                "Save Fitness Profile"
              )}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}