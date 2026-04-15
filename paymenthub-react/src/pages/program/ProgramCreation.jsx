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
  IconButton,
  Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

const ProgramCreation = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  // Mock data
  const dataSource = [
    {
      id: "1",
      Program_name: "Premium Rewards",
      Program_code: "PRM-001",
      Program_category: "Rewards",
    },
    {
      id: "2",
      Program_name: "Corporate Cashback",
      Program_code: "CCB-002",
      Program_category: "Cashback",
    },
  ];

  const handleChangePage = (_event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const insertProgram = () => {
    console.log("Add program clicked");
  };

  return (
    <Box sx={{ p: 4 }}>
      <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h5" fontWeight="bold" color="primary">
            Program Creation
          </Typography>
          <Tooltip title="Add Program">
            <IconButton
              color="primary"
              onClick={insertProgram}
              sx={{
                bgcolor: "primary.light",
                color: "white",
                "&:hover": { bgcolor: "primary.main" },
              }}
            >
              <AddIcon />
            </IconButton>
          </Tooltip>
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="program table">
            <TableHead sx={{ bgcolor: "grey.100" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Program Id</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Program Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Program Code</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>
                  Program Category
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {dataSource
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.id}</TableCell>
                    <TableCell>{row.Program_name}</TableCell>
                    <TableCell>{row.Program_code}</TableCell>
                    <TableCell>{row.Program_category}</TableCell>
                  </TableRow>
                ))}
              {dataSource.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                    No Records Found
                  </TableCell>
                </TableRow>
              )}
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

export default ProgramCreation;
