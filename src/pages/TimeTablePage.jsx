import { useState } from "react";
import { Box, Button } from "@mui/material";
import CancelIcon from "@mui/icons-material/Cancel";
import SaveIcon from "@mui/icons-material/Save";
import TimetableConfig from "../components/timetable/TimeTableConfig";
import DayTabs from "../components/timetable/DayTabs";
import DaySchedule from "../components/timetable/DaySchedule";
import BatchConfig from "../components/timetable/BatchConfig";
import DescriptionBox from "../components/timetable/DescriptionBox";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function TimeTablePage() {
  const [activeDay, setActiveDay] = useState("Monday");
  const [timetable, setTimetable] = useState(
    Object.fromEntries(DAYS.map((d) => [d, []]))
  );

  const addLecture = (day, lecture) => {
    setTimetable((prev) => ({
      ...prev,
      [day]: [...prev[day], lecture],
    }));
  };

  const updateLecture = (day, id, data) => {
    setTimetable((prev) => ({
      ...prev,
      [day]: prev[day].map((l) => (l.id === id ? { ...l, ...data } : l)),
    }));
  };

  const deleteLecture = (day, id) => {
    setTimetable((prev) => ({
      ...prev,
      [day]: prev[day].filter((l) => l.id !== id),
    }));
  };

  return (
    <Box>
      <TimetableConfig />
      <DayTabs days={DAYS} activeDay={activeDay} setActiveDay={setActiveDay} />
      <DaySchedule
        day={activeDay}
        lectures={timetable[activeDay]}
        onAdd={addLecture}
        onDelete={deleteLecture}
        onUpdate={(id, data) => updateLecture(activeDay, id, data)}
      />
      <BatchConfig />
      <DescriptionBox />
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}>
        <Button
          variant="outlined"
          startIcon={<CancelIcon />}
          sx={{ textTransform: "none" }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          color="primary"
          startIcon={<SaveIcon />}
          sx={{ textTransform: "none" }}
        >
          Save Timetable
        </Button>
      </Box>
    </Box>
  );
}
