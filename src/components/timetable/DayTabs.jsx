import { Tabs, Tab, Box } from "@mui/material";

export default function DayTabs({ days, activeDay, setActiveDay }) {
  const handleChange = (event, newValue) => {
    setActiveDay(days[newValue]);
  };

  const activeIndex = days.indexOf(activeDay) >= 0 ? days.indexOf(activeDay) : 0;

  return (
    <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
      <Tabs
        value={activeIndex}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          "& .MuiTab-root": {
            textTransform: "none",
            fontWeight: 500,
            fontSize: "0.95rem",
            minHeight: 48,
          },
        }}
      >
        {days.map((day) => (
          <Tab key={day} label={day} />
        ))}
      </Tabs>
    </Box>
  );
}
