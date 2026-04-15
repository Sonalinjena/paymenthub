// @ts-nocheck
import React, { useState } from "react";
import {
  Box,
  Card,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Button,
  Grid,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";

const GenericReportTemplate = ({ title, description }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const mockData = Array.from({ length: 25 }, (_, i) => ({
    id: `REF-${2000 + i}`,
    date: `2026-04-${String((i % 30) + 1).padStart(2, "0")}`,
    amount: (Math.random() * 1000).toFixed(2),
    status: i % 3 === 0 ? "Pending" : i % 5 === 0 ? "Failed" : "Completed",
  }));

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" color="primary" mb={1}>
        {title}
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        {description}
      </Typography>

      <Card sx={{ p: 3, mb: 4, borderRadius: 3, boxShadow: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid xs={12} sm={4}>
            <TextField
              fullWidth
              label="Search Reference ID"
              variant="outlined"
              size="small"
            />
          </Grid>
          <Grid xs={12} sm={4}>
            <TextField
              fullWidth
              label="Date Range"
              type="date"
              InputLabelProps={{ shrink: true }}
              variant="outlined"
              size="small"
            />
          </Grid>
          <Grid xs={12} sm={4} display="flex" justifyContent="flex-end">
            <Button variant="contained" startIcon={<DownloadIcon />}>
              Export CSV
            </Button>
          </Grid>
        </Grid>
      </Card>

      <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <TableContainer>
          <Table sx={{ minWidth: 650 }}>
            <TableHead sx={{ bgcolor: "grey.100" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Reference ID</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Date</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Amount (INR)</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mockData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.id}</TableCell>
                    <TableCell>{row.date}</TableCell>
                    <TableCell>₹{row.amount}</TableCell>
                    <TableCell
                      sx={{
                        color:
                          row.status === "Completed"
                            ? "success.main"
                            : row.status === "Failed"
                              ? "error.main"
                              : "warning.main",
                        fontWeight: "bold",
                      }}
                    >
                      {row.status}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={mockData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      </Card>
    </Box>
  );
};

export default GenericReportTemplate;
