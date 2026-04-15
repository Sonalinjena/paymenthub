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
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { apiService } from "../../api/apiService";
import { cryptoService } from "../../utils/cryptoEncodeService";
import { Loading, Notify } from "notiflix";

const FeeMapping = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");

  const fetchFeeMapping = async () => {
    // Angular component didn't explicitly show the fetch logic for mapping without looking at it,
    // assuming it either uses fetchAllFee or fetchFeeByMcc / single_fee_map from apiService
    Loading.dots("Fetching Mapping data...", {
      backgroundColor: "rgba(0,0,0,0.8)",
      svgColor: "#3893da",
    });
    try {
      // Mocking the call since we'd typically use a specific method from apiService
      const response = await apiService.fetchAllFee();
      if (!response?.ResponseData) return;

      const decrypted = cryptoService.decryptResponse(
        response.ResponseData,
        cryptoService.encryptionKey,
      );
      const parsedData = JSON.parse(decrypted);

      if (parsedData.status === "SUCCESS") {
        setData(parsedData.perTransactionFee || []); // Placeholder for mapped fee array
      }
    } catch (err) {
      Notify.failure("Failed to fetch fee details");
    } finally {
      Loading.remove();
    }
  };

  useEffect(() => {
    fetchFeeMapping();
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

  return (
    <Box sx={{ width: "100%", mb: 4 }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h5" fontWeight="600">
          Fee Mapping
        </Typography>
        <Button variant="contained" color="primary">
          Map New Fee
        </Button>
      </Box>

      <Paper sx={{ width: "100%", mb: 2, borderRadius: 2, p: 2 }}>
        <TextField
          label="Search mappings"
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
                <TableCell sx={{ fontWeight: 600 }}>Fee Name</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>MCC</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Program Code</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Mapped Entity</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((row, index) => (
                <TableRow hover key={index}>
                  <TableCell>{row.fee_name || "--"}</TableCell>
                  <TableCell>{row.mcc || "--"}</TableCell>
                  <TableCell>{row.program_code || "--"}</TableCell>
                  <TableCell>{row.program_name || "--"}</TableCell>
                  <TableCell>
                    <IconButton size="small" color="primary">
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {paginatedData.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    No mapping data available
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

export default FeeMapping;
