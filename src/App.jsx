import { Container, Box, Typography, IconButton } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import TimetablePage from "./pages/TimeTablePage";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
      <Box
        sx={{
          backgroundColor: "background.paper",
          px: 3,
          py: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: 1,
          mb: 3,
        }}
      >
        <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
          Class Timetable Management
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton color="default" size="small">
            <NotificationsIcon />
          </IconButton>
          <IconButton color="default" size="small">
            <SettingsIcon />
          </IconButton>
          <IconButton color="default" size="small">
            <AccountCircleIcon />
          </IconButton>
        </Box>
      </Box>
      <Container maxWidth="xl" sx={{ pb: 4 }}>
        <TimetablePage />
      </Container>
    </Box>
  );
}
