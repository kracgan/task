import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Box,
} from "@mui/material";

export default function TimeTableConfig() {
  const [formData, setFormData] = useState({
    class: "",
    section: "",
    subjectGroup: "",
    startDate: "",
    endDate: "",
    periodDuration: "",
    periodInterval: "",
  });

  const [errors, setErrors] = useState({
    class: "",
    section: "",
    subjectGroup: "",
    startDate: "",
    endDate: "",
    periodDuration: "",
    periodInterval: "",
  });

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "class":
        if (!value.trim()) {
          error = "Class is required";
        }
        break;
      case "section":
        if (!value.trim()) {
          error = "Section is required";
        }
        break;
      case "subjectGroup":
        if (!value.trim()) {
          error = "Subject Group is required";
        }
        break;
      case "startDate":
        if (!value) {
          error = "Start date is required";
        }
        break;
      case "endDate":
        if (!value) {
          error = "End date is required";
        } else if (formData.startDate && value < formData.startDate) {
          error = "End date must be after start date";
        }
        break;
      case "periodDuration":
        if (!value) {
          error = "Period duration is required";
        } else if (parseInt(value) <= 0) {
          error = "Period duration must be greater than 0";
        }
        break;
      case "periodInterval":
        if (!value) {
          error = "Period interval is required";
        } else if (parseInt(value) < 0) {
          error = "Period interval must be 0 or greater";
        }
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
      }
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Form is valid, proceed with submission
      console.log("Form submitted:", formData);
    }
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 3 }}>
          Timetable Configuration
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              name="class"
              label="Class"
              placeholder="Enter class"
              variant="outlined"
              value={formData.class}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.class}
              helperText={errors.class}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              name="section"
              label="Section"
              placeholder="Enter section"
              variant="outlined"
              value={formData.section}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.section}
              helperText={errors.section}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              name="subjectGroup"
              label="Subject Group"
              placeholder="Enter subject group"
              variant="outlined"
              value={formData.subjectGroup}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.subjectGroup}
              helperText={errors.subjectGroup}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              name="startDate"
              label="Start date"
              type="date"
              variant="outlined"
              InputLabelProps={{
                shrink: true,
              }}
              value={formData.startDate}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.startDate}
              helperText={errors.startDate}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              name="endDate"
              label="End date"
              type="date"
              variant="outlined"
              InputLabelProps={{
                shrink: true,
              }}
              value={formData.endDate}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.endDate}
              helperText={errors.endDate}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              name="periodDuration"
              label="Period Duration (mins)"
              type="number"
              placeholder="e.g., 45"
              variant="outlined"
              value={formData.periodDuration}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.periodDuration}
              helperText={errors.periodDuration}
              required
              inputProps={{ min: 1 }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              name="periodInterval"
              label="Period Interval (mins)"
              type="number"
              placeholder="e.g., 10"
              variant="outlined"
              value={formData.periodInterval}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.periodInterval}
              helperText={errors.periodInterval}
              required
              inputProps={{ min: 0 }}
            />
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={handleSubmit}
              >
                Apply Settings
              </Button>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
