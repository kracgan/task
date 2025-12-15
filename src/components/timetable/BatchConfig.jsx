import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Grid,
  Box,
} from "@mui/material";
import GroupsIcon from "@mui/icons-material/Groups";

export default function BatchConfig() {
  const [formData, setFormData] = useState({
    batchName: "",
    rollNoFrom: "",
    rollNoTo: "",
  });

  const [errors, setErrors] = useState({
    batchName: "",
    rollNoFrom: "",
    rollNoTo: "",
  });

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "batchName":
        // Optional field, no validation needed
        break;
      case "rollNoFrom":
        if (value && parseInt(value) <= 0) {
          error = "Roll number must be greater than 0";
        }
        break;
      case "rollNoTo":
        if (value) {
          if (parseInt(value) <= 0) {
            error = "Roll number must be greater than 0";
          } else if (
            formData.rollNoFrom &&
            parseInt(value) < parseInt(formData.rollNoFrom)
          ) {
            error = "Roll No. To must be greater than or equal to Roll No. From";
          }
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

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <GroupsIcon sx={{ mr: 1, color: "primary.main" }} />
          <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
            Batch Configuration (Optional)
          </Typography>
        </Box>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              name="batchName"
              label="Batch Name"
              placeholder="e.g., Lab Group A"
              variant="outlined"
              value={formData.batchName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.batchName}
              helperText={errors.batchName}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              name="rollNoFrom"
              label="Roll No. From"
              type="number"
              placeholder="e.g., 1"
              variant="outlined"
              value={formData.rollNoFrom}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.rollNoFrom}
              helperText={errors.rollNoFrom}
              inputProps={{ min: 1 }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              name="rollNoTo"
              label="Roll No. To"
              type="number"
              placeholder="e.g., 30"
              variant="outlined"
              value={formData.rollNoTo}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.rollNoTo}
              helperText={errors.rollNoTo}
              inputProps={{ min: 1 }}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
