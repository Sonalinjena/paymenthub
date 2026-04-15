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
  Chip,
} from "@mui/material";

const RentalReport = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  // Mock data
  const dataSource = [
    {
      rental_id: "RNT-9901",
      entry_type: "CREDIT",
      amount: 1500,
      description: "Monthly rental fee collected",
      entry_date: "2026-04-01",
    },
    {
      rental_id: "RNT-9902",
      entry_type: "DEBIT",
      amount: 500,
      description: "Refund for device issue",
      entry_date: "2026-04-05",
    },
  ];

  const handleChangePage = (_event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="primary" mb={3}>
          Rental Report
        </Typography>

        <TableContainer>
          <Table sx={{ minWidth: 700 }} aria-label="rental report table">
            <TableHead sx={{ bgcolor: "grey.100" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Rental ID</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Entry Type</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Amount</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Entry Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {dataSource
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>{row.rental_id}</TableCell>
                    <TableCell>
                      <Chip
                        label={row.entry_type}
                        size="small"
                        color={
                          row.entry_type === "CREDIT" ? "success" : "error"
                        }
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>₹{row.amount}</TableCell>
                    <TableCell>{row.description}</TableCell>
                    <TableCell>
                      {new Date(row.entry_date).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 20]}
          component="div"
          count={dataSource.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </Box>
  );
};

export default RentalReport;
