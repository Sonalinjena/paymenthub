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
  Tabs,
  Tab,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AssessmentIcon from "@mui/icons-material/Assessment";
import { apiService } from "../../api/apiService";
import { cryptoService } from "../../utils/cryptoEncodeService";
import { Loading, Notify } from "notiflix";

const FeeConstructor = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const [perTxnData, setPerTxnData] = useState([]);
  const [rollingData, setRollingData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [search, setSearch] = useState("");

  const displayedColumns = [
    { id: "fee_name", label: "Fee Name" },
    { id: "mcc", label: "MCC" },
    { id: "program_code", label: "Program Code" },
    { id: "program_name", label: "Program Name" },
    { id: "transaction_type", label: "Transaction Type" },
    { id: "transaction_status", label: "Transaction Status" },
    { id: "fee_model", label: "Fee Model" },
    { id: "value", label: "Value" },
    { id: "action", label: "Action" },
  ];

  const fetchFee = async () => {
    Loading.dots("Fetching...", {
      backgroundColor: "rgba(0,0,0,0.8)",
      svgColor: "#3893da",
    });
    try {
      const response = await apiService.fetchAllFee();
      if (!response?.ResponseData) {
        Notify.failure("Invalid encrypted response");
        return;
      }

      const decryptedResponse = cryptoService.decryptResponse(
        response.ResponseData,
        cryptoService.encryptionKey,
      );
      const data = JSON.parse(decryptedResponse);

      if (data.status === "SUCCESS") {
        setPerTxnData(data.perTransactionFee || []);
        setRollingData(data.rollingReserveFee || []);
      } else {
        Notify.failure(data.statusDesc || "Unknown error");
      }
    } catch (err) {
      console.error(err);
      Notify.failure("Failed to fetch fee details");
    } finally {
      Loading.remove();
    }
  };

  useEffect(() => {
    fetchFee();
  }, []);

  const handleTabChange = (_event, newValue) => {
    setTabIndex(newValue);
    setPage(0);
  };

  const handleChangePage = (_event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const currentData = tabIndex === 0 ? perTxnData : rollingData;
  const filteredData = currentData.filter((row) =>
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
          Fee Constructor
        </Typography>
        <Button variant="contained" color="primary">
          Add New Fee
        </Button>
      </Box>

      <Paper
        sx={{
          width: "100%",
          mb: 2,
          borderRadius: 2,
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        }}
      >
        <Box sx={{ borderBottom: 1, borderColor: "divider", px: 2, pt: 2 }}>
          <Tabs value={tabIndex} onChange={handleTabChange}>
            <Tab label="Per Transaction Fee" />
            <Tab label="Rolling Reserve Fee" />
          </Tabs>
        </Box>

        <Box sx={{ p: 2, display: "flex", gap: 2 }}>
          <TextField
            label="Search"
            variant="outlined"
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ width: 300 }}
          />
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
            <TableHead sx={{ bgcolor: "rgba(0,0,0,0.02)" }}>
              <TableRow>
                {displayedColumns.map((col) => (
                  <TableCell key={col.id} sx={{ fontWeight: 600 }}>
                    {col.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((row, index) => (
                <TableRow hover key={index}>
                  <TableCell>{row.fee_name || "--"}</TableCell>
                  <TableCell>{row.mcc || "--"}</TableCell>
                  <TableCell>{row.program_code || "--"}</TableCell>
                  <TableCell>{row.program_name || "--"}</TableCell>
                  <TableCell>{row.transaction_type || "--"}</TableCell>
                  <TableCell>{row.transaction_status || "--"}</TableCell>
                  <TableCell>{row.fee_model || "--"}</TableCell>
                  <TableCell>{row.value || "--"}</TableCell>
                  <TableCell>
                    <Box display="flex" gap={1}>
                      <IconButton size="small" color="info" title="Report">
                        <AssessmentIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" color="primary" title="Edit">
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" color="error" title="Delete">
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
              {paginatedData.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} align="center" sx={{ py: 3 }}>
                    No fee data available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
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

export default FeeConstructor;
