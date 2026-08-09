import { Routes, Route } from "react-router-dom";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Divider,
  Avatar,
  Button,
} from "@mui/material";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import {
  Signup,
  Login,
  Dashboard,
  FitnessProfile,
} from "./pages";

// ============================================
// Reusable Placeholder
// ============================================

function ComingSoon({ title, description, icon }) {
  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, md: 6 },
          borderRadius: 4,
          textAlign: "center",
          maxWidth: 520,
          width: "100%",
          background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
          border: "1px solid #bbf7d0",
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            bgcolor: "#16a34a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 3,
            fontSize: 36,
          }}
        >
          {icon}
        </Box>

        <Typography
          variant="h4"
          fontWeight="700"
          sx={{ color: "#14532d", mb: 1.5 }}
        >
          {title}
        </Typography>

        <Typography
          variant="body1"
          sx={{ color: "#166534", opacity: 0.9, lineHeight: 1.6 }}
        >
          {description}
        </Typography>

        <Box
          sx={{
            mt: 4,
            py: 1.2,
            px: 3,
            display: "inline-block",
            borderRadius: 99,
            bgcolor: "#16a34a",
            color: "white",
            fontWeight: 600,
            fontSize: "0.9rem",
          }}
        >
          Coming Soon
        </Box>
      </Paper>
    </Box>
  );
}

// ============================================
// WORKOUT PAGE
// ============================================

function Workout() {
  const workouts = [
    {
      day: "Monday",
      title: "Upper Body Strength",
      duration: "45 min",
      difficulty: "Intermediate",
      exercises: [
        { name: "Push-ups", sets: "3 × 12" },
        { name: "Dumbbell Shoulder Press", sets: "3 × 10" },
        { name: "Bent Over Rows", sets: "3 × 12" },
        { name: "Bicep Curls", sets: "3 × 15" },
        { name: "Tricep Dips", sets: "3 × 12" },
      ],
    },
    {
      day: "Wednesday",
      title: "Lower Body Power",
      duration: "50 min",
      difficulty: "Intermediate",
      exercises: [
        { name: "Squats", sets: "4 × 12" },
        { name: "Lunges", sets: "3 × 10 each" },
        { name: "Deadlifts", sets: "3 × 10" },
        { name: "Calf Raises", sets: "3 × 15" },
        { name: "Glute Bridges", sets: "3 × 15" },
      ],
    },
    {
      day: "Friday",
      title: "Full Body HIIT",
      duration: "40 min",
      difficulty: "Advanced",
      exercises: [
        { name: "Burpees", sets: "4 × 10" },
        { name: "Mountain Climbers", sets: "3 × 30s" },
        { name: "Jump Squats", sets: "3 × 15" },
        { name: "Plank", sets: "3 × 45s" },
        { name: "High Knees", sets: "3 × 30s" },
      ],
    },
  ];

  return (
    <Box sx={{ pb: 5 }}>
      <Box
        sx={{
          mb: 4,
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          background:
            "linear-gradient(135deg, #14532d 0%, #166534 50%, #22c55e 100%)",
          color: "white",
        }}
      >
        <Typography variant="h4" fontWeight="700">
          Your Workout Plan 💪
        </Typography>
        <Typography sx={{ mt: 1, opacity: 0.9 }}>
          Personalized training schedule for this week
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {workouts.map((workout, index) => (
          <Grid key={index} size={{ xs: 12, md: 4 }}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 3,
                boxShadow: "0 8px 25px rgba(0,0,0,0.07)",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Chip
                    label={workout.day}
                    sx={{
                      bgcolor: "#dcfce7",
                      color: "#166534",
                      fontWeight: 600,
                    }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    {workout.duration}
                  </Typography>
                </Box>

                <Typography variant="h6" fontWeight="700" sx={{ mb: 1 }}>
                  {workout.title}
                </Typography>

                <Chip
                  label={workout.difficulty}
                  size="small"
                  sx={{
                    mb: 2,
                    bgcolor:
                      workout.difficulty === "Advanced"
                        ? "#fee2e2"
                        : "#fef3c7",
                    color:
                      workout.difficulty === "Advanced"
                        ? "#b91c1c"
                        : "#b45309",
                  }}
                />

                <Divider sx={{ my: 2 }} />

                {workout.exercises.map((ex, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      py: 1,
                      borderBottom:
                        i !== workout.exercises.length - 1
                          ? "1px solid #f3f4f6"
                          : "none",
                    }}
                  >
                    <Typography variant="body2">{ex.name}</Typography>
                    <Typography
                      variant="body2"
                      fontWeight="600"
                      color="text.secondary"
                    >
                      {ex.sets}
                    </Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// ============================================
// DIET PAGE
// ============================================

function Diet() {
  const meals = [
    {
      time: "Breakfast",
      calories: 420,
      items: [
        { name: "Oatmeal with Banana", cal: 280 },
        { name: "Boiled Eggs (2)", cal: 140 },
      ],
      color: "#fef3c7",
    },
    {
      time: "Lunch",
      calories: 550,
      items: [
        { name: "Grilled Chicken Breast", cal: 280 },
        { name: "Brown Rice", cal: 180 },
        { name: "Mixed Salad", cal: 90 },
      ],
      color: "#dcfce7",
    },
    {
      time: "Snack",
      calories: 180,
      items: [
        { name: "Greek Yogurt", cal: 120 },
        { name: "Handful of Almonds", cal: 60 },
      ],
      color: "#e0e7ff",
    },
    {
      time: "Dinner",
      calories: 480,
      items: [
        { name: "Baked Salmon", cal: 250 },
        { name: "Steamed Vegetables", cal: 100 },
        { name: "Quinoa", cal: 130 },
      ],
      color: "#fce7f3",
    },
  ];

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const goalCalories = 1850;
  const progress = Math.min(100, (totalCalories / goalCalories) * 100);

  return (
    <Box sx={{ pb: 5 }}>
      <Box
        sx={{
          mb: 4,
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          background:
            "linear-gradient(135deg, #14532d 0%, #166534 50%, #22c55e 100%)",
          color: "white",
        }}
      >
        <Typography variant="h4" fontWeight="700">
          Your Diet Plan 🥗
        </Typography>
        <Typography sx={{ mt: 1, opacity: 0.9 }}>
          Today's meal plan • {totalCalories} / {goalCalories} kcal
        </Typography>

        <Box sx={{ mt: 3 }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 10,
              borderRadius: 5,
              bgcolor: "rgba(255,255,255,0.25)",
              "& .MuiLinearProgress-bar": {
                bgcolor: "white",
              },
            }}
          />
        </Box>
      </Box>

      <Grid container spacing={3}>
        {meals.map((meal, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 3,
                boxShadow: "0 8px 25px rgba(0,0,0,0.07)",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: meal.color,
                    mb: 2,
                    textAlign: "center",
                  }}
                >
                  <Typography fontWeight="700">{meal.time}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {meal.calories} kcal
                  </Typography>
                </Box>

                {meal.items.map((item, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      py: 1.2,
                      borderBottom:
                        i !== meal.items.length - 1
                          ? "1px solid #f3f4f6"
                          : "none",
                    }}
                  >
                    <Typography variant="body2">{item.name}</Typography>
                    <Typography
                      variant="body2"
                      fontWeight="600"
                      color="text.secondary"
                    >
                      {item.cal}
                    </Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// ============================================
// AI COACH PAGE (Dummy)
// ============================================

function AICoach() {
  const tips = [
    {
      title: "Stay Consistent",
      message:
        "Even 20 minutes of exercise daily is better than 2 hours once a week. Consistency beats intensity.",
      type: "Motivation",
    },
    {
      title: "Protein Intake",
      message:
        "Aim for 1.6–2.2g of protein per kg of body weight to support muscle recovery and growth.",
      type: "Nutrition",
    },
    {
      title: "Sleep Matters",
      message:
        "Poor sleep reduces fat loss and muscle gains. Target 7–9 hours of quality sleep every night.",
      type: "Recovery",
    },
    {
      title: "Progressive Overload",
      message:
        "Gradually increase weight or reps every week. This is the key to continuous improvement.",
      type: "Training",
    },
  ];

  const chatMessages = [
    {
      from: "ai",
      text: "Hi! I'm your AI Fitness Coach 🤖 How can I help you today?",
    },
    {
      from: "user",
      text: "I want to lose fat but keep muscle. Any tips?",
    },
    {
      from: "ai",
      text: "Great goal! Focus on a slight calorie deficit (300–500 kcal), high protein intake, and strength training 3–4 times a week. Avoid crash diets.",
    },
  ];

  return (
    <Box sx={{ pb: 5 }}>
      {/* Header */}
      <Box
        sx={{
          mb: 4,
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          background:
            "linear-gradient(135deg, #14532d 0%, #166534 50%, #22c55e 100%)",
          color: "white",
        }}
      >
        <Typography variant="h4" fontWeight="700">
          AI Fitness Coach 🤖
        </Typography>
        <Typography sx={{ mt: 1, opacity: 0.9 }}>
          Personalized tips and guidance for your fitness journey
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Tips */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Typography variant="h6" fontWeight="700" sx={{ mb: 2 }}>
            Today's Tips
          </Typography>

          <Grid container spacing={2}>
            {tips.map((tip, index) => (
              <Grid key={index} size={{ xs: 12, sm: 6 }}>
                <Card
                  sx={{
                    height: "100%",
                    borderRadius: 3,
                    boxShadow: "0 8px 25px rgba(0,0,0,0.07)",
                  }}
                >
                  <CardContent sx={{ p: 2.5 }}>
                    <Chip
                      label={tip.type}
                      size="small"
                      sx={{
                        mb: 1.5,
                        bgcolor: "#dcfce7",
                        color: "#166534",
                        fontWeight: 600,
                      }}
                    />
                    <Typography fontWeight="700" sx={{ mb: 1 }}>
                      {tip.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {tip.message}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* Chat Preview */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: "0 8px 25px rgba(0,0,0,0.07)",
              height: "100%",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight="700" sx={{ mb: 2 }}>
                Chat with AI Coach
              </Typography>

              <Box
                sx={{
                  bgcolor: "#f8fafc",
                  borderRadius: 2,
                  p: 2,
                  mb: 2,
                  maxHeight: 320,
                  overflowY: "auto",
                }}
              >
                {chatMessages.map((msg, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      justifyContent:
                        msg.from === "user" ? "flex-end" : "flex-start",
                      mb: 1.5,
                    }}
                  >
                    {msg.from === "ai" && (
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: "#16a34a",
                          fontSize: 14,
                          mr: 1,
                        }}
                      >
                        AI
                      </Avatar>
                    )}
                    <Box
                      sx={{
                        maxWidth: "75%",
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor:
                          msg.from === "user" ? "#16a34a" : "white",
                        color: msg.from === "user" ? "white" : "text.primary",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      }}
                    >
                      <Typography variant="body2">{msg.text}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>

              <Button
                fullWidth
                variant="contained"
                sx={{
                  bgcolor: "#16a34a",
                  borderRadius: 2,
                  py: 1.2,
                  "&:hover": { bgcolor: "#15803d" },
                }}
              >
                Start Conversation
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

// ============================================
// Other Temporary Pages
// ============================================

function Tracker() {
  return (
    <ComingSoon
      title="Habit Tracker"
      description="Track water intake, meals, workouts, and sleep daily to stay consistent with your goals."
      icon="✅"
    />
  );
}

function Profile() {
  return (
    <ComingSoon
      title="My Profile"
      description="Manage your account details, preferences, and fitness settings here."
      icon="👤"
    />
  );
}

// ============================================
// APP
// ============================================

function App() {
  return (
    <Routes>
      {/* ========== PUBLIC ROUTES ========== */}
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* ========== PROTECTED ROUTES ========== */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="fitness-profile" element={<FitnessProfile />} />
        <Route path="workout" element={<Workout />} />
        <Route path="diet" element={<Diet />} />
        <Route path="tracker" element={<Tracker />} />
        <Route path="ai-coach" element={<AICoach />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default App;