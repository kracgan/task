import {
  Card,
  CardContent,
  Typography,
  TextField,
  Box,
} from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";

export default function DescriptionBox() {
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <DescriptionIcon sx={{ mr: 1, color: "primary.main" }} />
          <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
            Description (Optional)
          </Typography>
        </Box>
        <TextField
          fullWidth
          multiline
          rows={4}
          placeholder="Add notes or description about this timetable..."
          variant="outlined"
        />
      </CardContent>
    </Card>
  );
}
