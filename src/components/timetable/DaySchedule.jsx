import { v4 as uuid } from "uuid";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  Table,
  TableBody,
  TableContainer,
  Paper,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LectureRow from "./LectureRow";
import LectureHeader from "./LectureHeader";

export default function DaySchedule({ day, lectures, onAdd, onDelete, onUpdate }) {
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
            {day} Lectures
          </Typography>
          <Chip
            icon={<AccessTimeIcon />}
            label="School Hours: 8:00 AM - 3:00 PM"
            color="primary"
            variant="outlined"
          />
        </Box>

        <TableContainer component={Paper} variant="outlined" sx={{ mb: 2 }}>
          <Table>
            <LectureHeader />
            <TableBody>
              {lectures.map((lecture) => (
                <LectureRow
                  key={lecture.id}
                  lecture={lecture}
                  onDelete={() => onDelete(day, lecture.id)}
                  onUpdate={onUpdate}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<AddIcon />}
            onClick={() =>
              onAdd(day, {
                id: uuid(),
                subject: "",
                teacher: "",
                room: "",
                from: "",
                to: "",
              })
            }
            sx={{
              textTransform: "none",
              px: 4,
              py: 1.5,
              fontSize: "1rem",
              fontWeight: 500,
            }}
          >
             Add Lecture
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
