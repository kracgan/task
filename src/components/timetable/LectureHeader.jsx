import { TableHead, TableRow, TableCell } from "@mui/material";

export default function LectureHeader() {
  return (
    <TableHead>
      <TableRow sx={{ backgroundColor: "primary.main" }}>
        <TableCell sx={{ color: "white", fontWeight: 600 }}>Subject</TableCell>
        <TableCell sx={{ color: "white", fontWeight: 600 }}>Teacher</TableCell>
        <TableCell sx={{ color: "white", fontWeight: 600 }}>Room No</TableCell>
        <TableCell sx={{ color: "white", fontWeight: 600 }}>Time From</TableCell>
        <TableCell sx={{ color: "white", fontWeight: 600 }}>Time To</TableCell>
        <TableCell sx={{ color: "white", fontWeight: 600 }} align="center">
          Actions
        </TableCell>
      </TableRow>
    </TableHead>
  );
}
