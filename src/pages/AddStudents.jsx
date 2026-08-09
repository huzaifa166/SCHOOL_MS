
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addStudent, updateStudent } from "../Redux/Studentslice/studentslices";

import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Alert,
  Divider,
} from "@mui/material";

const AddStudents = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { students } = useSelector((state) => state.studentSlice);

  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    fathername: "",
    dob: "",
    class: "",
    guardian: "",
    guardiancontact: "",
    rollno: "",
  });

  useEffect(() => {
    if (id) {
      const editStd = students.find((std) => std.id == id);

      if (editStd) {
        setFormData(editStd);
      }
    }
  }, [id, students]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (id) {
      dispatch(updateStudent(formData));
      setMessage("Student updated successfully!");
    } else {
      dispatch(
        addStudent({
          ...formData,
          id: Date.now(),
        })
      );
      setMessage("Student added successfully!");
    }

    setFormData({
      name: "",
      fathername: "",
      dob: "",
      class: "",
      guardian: "",
      guardiancontact: "",
      rollno: "",
    });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h5" fontWeight="bold">
          Student Management
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {id ? "Edit Student Details" : "Add New Student"}
        </Typography>
      </Box>

      <Paper
        elevation={4}
        sx={{
          p: 3,
          borderRadius: 3,
        }}
      >
        <Divider sx={{ mb: 3 }} />

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Student Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Father Name"
                name="fathername"
                value={formData.fathername}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                type="date"
                label="Date of Birth"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Class"
                name="class"
                value={formData.class}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Guardian Name"
                name="guardian"
                value={formData.guardian}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Guardian Contact"
                name="guardiancontact"
                value={formData.guardiancontact}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Last Institute"
                name="rollno"
                value={formData.rollno}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                }}
              >
                {id ? "Update Student" : "Save Student"}
              </Button>
            </Grid>
          </Grid>

          {message && (
            <Alert severity="success" sx={{ mt: 2 }}>
              {message}
            </Alert>
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default AddStudents;

