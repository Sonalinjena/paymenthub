import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Button,
  IconButton,
  TextField,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { Notify, Loading } from "notiflix";

const AdminProgram = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");

  const fetchAdminPrograms = async () => {
    Loading.dots("Fetching Admin Programs...", {
      backgroundColor: "rgba(0,0,0,0.8)",
      svgColor: "#3893da",
    });
    try {
      // Mocked assuming standard implementation equivalent to `admin_prog_fetch`
      // which we will add to apiService shortly if requested.
      // Temporarily mock the response payload for UI fidelity.
      setData([
        {
          program_code: "PRG1001",
          category: "RETAIL",
          status: "ACTIVE",
          created_at: "2023-10-01",
        },
        {
          program_code: "PRG1002",
          category: "CORPORATE",
          status: "ACTIVE",
          created_at: "2023-10-05",
        },
      ]);
    } catch (err) {
      Notify.failure("Failed to fetch admin program details");
    } finally {
      Loading.remove();
    }
  };

  useEffect(() => {
    fetchAdminPrograms();
  }, []);

  const handleChangePage = (_event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredData = data.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(search.toLowerCase()),
    ),
  );
  const paginatedData = filteredData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const handleUnmap = (programCode) => {
    Notify.confirm(
      "Unmap Program",
      `Are you sure you want to unmap ${programCode}?`,
      "Yes, Unmap",
      "Cancel",
      () => {
        Notify.success(`${programCode} unmapped successfully`);
        setData(data.filter((d) => d.program_code !== programCode));
      },
    );
  };

  return (
    <Box sx={{ width: "100%", mb: 4 }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h5" fontWeight="600">
          Admin Program Management
        </Typography>
        <Button variant="contained" color="secondary">
          Refresh State
        </Button>
      </Box>

      <Paper sx={{ width: "100%", mb: 2, borderRadius: 2, p: 2 }}>
        <TextField
          label="Search programs"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: 300, mb: 2 }}
        />

        <TableContainer>
          <Table sx={{ minWidth: 750 }}>
            <TableHead sx={{ bgcolor: "rgba(0,0,0,0.02)" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Program Code</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Created Date</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((row, index) => (
                <TableRow hover key={index}>
                  <TableCell>{row.program_code || "--"}</TableCell>
                  <TableCell>{row.category || "--"}</TableCell>
                  <TableCell>{row.status || "--"}</TableCell>
                  <TableCell>{row.created_at || "--"}</TableCell>
                  <TableCell>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleUnmap(row.program_code)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {paginatedData.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    No programs mapped to this admin
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[10, 25, 50]}
          component="div"
          count={filteredData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
};

export default AdminProgram;
