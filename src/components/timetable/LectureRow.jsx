import { useState, useEffect } from "react";
import { TableRow, TableCell, TextField, Button } from "@mui/material";

export default function LectureRow({ lecture, onDelete, onUpdate }) {
  const [formData, setFormData] = useState({
    subject: lecture?.subject || "",
    teacher: lecture?.teacher || "",
    room: lecture?.room || "",
    from: lecture?.from || "",
    to: lecture?.to || "",
  });

  const [errors, setErrors] = useState({
    subject: "",
    teacher: "",
    room: "",
    from: "",
    to: "",
  });

  // Sync formData when lecture prop changes
  useEffect(() => {
    setFormData({
      subject: lecture?.subject || "",
      teacher: lecture?.teacher || "",
      room: lecture?.room || "",
      from: lecture?.from || "",
      to: lecture?.to || "",
    });
  }, [lecture?.id]);

  const validateField = (name, value, currentFormData) => {
    let error = "";
    switch (name) {
      case "subject":
        if (!value.trim()) {
          error = "Subject is required";
        }
        break;
      case "teacher":
        if (!value.trim()) {
          error = "Teacher is required";
        }
        break;
      case "room":
        if (!value.trim()) {
          error = "Room number is required";
        }
        break;
      case "from":
        if (!value) {
          error = "Start time is required";
        }
        break;
      case "to":
        if (!value) {
          error = "End time is required";
        } else if (currentFormData.from && value <= currentFormData.from) {
          error = "End time must be after start time";
        }
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      const error = validateField(name, value, updated);
      setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
      return updated;
    });
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      const error = validateField(name, value, updated);
      setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
      // Update parent when field loses focus
      if (onUpdate && lecture?.id) {
        onUpdate(lecture.id, updated);
      }
      return updated;
    });
  };

  return (
    <TableRow
      sx={{
        "&:hover": {
          backgroundColor: "action.hover",
        },
      }}
    >
      <TableCell>
        <TextField
          fullWidth
          size="small"
          name="subject"
          placeholder="Enter subject"
          variant="outlined"
          value={formData.subject}
          onChange={handleChange}
          onBlur={handleBlur}
          error={!!errors.subject}
          helperText={errors.subject}
          required
        />
      </TableCell>
      <TableCell>
        <TextField
          fullWidth
          size="small"
          name="teacher"
          placeholder="Enter teacher name"
          variant="outlined"
          value={formData.teacher}
          onChange={handleChange}
          onBlur={handleBlur}
          error={!!errors.teacher}
          helperText={errors.teacher}
          required
        />
      </TableCell>
      <TableCell>
        <TextField
          fullWidth
          size="small"
          name="room"
          placeholder="e.g. 101"
          variant="outlined"
          value={formData.room}
          onChange={handleChange}
          onBlur={handleBlur}
          error={!!errors.room}
          helperText={errors.room}
          required
        />
      </TableCell>
      <TableCell>
        <TextField
          fullWidth
          size="small"
          name="from"
          type="time"
          variant="outlined"
          InputLabelProps={{
            shrink: true,
          }}
          value={formData.from}
          onChange={handleChange}
          onBlur={handleBlur}
          error={!!errors.from}
          helperText={errors.from}
          required
        />
      </TableCell>
      <TableCell>
        <TextField
          fullWidth
          size="small"
          name="to"
          type="time"
          variant="outlined"
          InputLabelProps={{
            shrink: true,
          }}
          value={formData.to}
          onChange={handleChange}
          onBlur={handleBlur}
          error={!!errors.to}
          helperText={errors.to}
          required
        />
      </TableCell>
      <TableCell align="center">
        <Button
          color="error"
          onClick={onDelete}
          size="small"
          sx={{ textTransform: "none" }}
        >
          Delete
        </Button>
      </TableCell>
    </TableRow>
  );
}
