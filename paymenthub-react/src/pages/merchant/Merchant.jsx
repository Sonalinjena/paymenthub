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
  Grid,
  Tabs,
  Tab,
  Button,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

// Mock data
const mockMerchants = [
  {
    merchant_id: "M-1001",
    name: "Acme Corp",
    admin: "John Doe",
    mcc: "5999",
    kyc_status: "Approved",
    created_date: "2026-01-10T10:00:00",
    updated_date: "2026-03-12T14:00:00",
    is_active: true,
    email: "john@acme.com",
    phone_number: "+1234567890",
    address: "123 Acme St",
    city: "Metropolis",
    state: "NY",
    pincode: "10001",
    program_info: [
      {
        program_category: "Rewards",
        programs: [{ program_name: "Acme Rewards", program_code: "AR-01" }],
      },
    ],
  },
  {
    merchant_id: "M-1002",
    name: "Global Tech",
    admin: "Jane Smith",
    mcc: "4814",
    kyc_status: "Pending",
    created_date: "2026-03-20T09:30:00",
    updated_date: "2026-04-01T11:15:00",
    is_active: false,
    email: "jane@globaltech.com",
    phone_number: "+1987654321",
    address: "456 Tech Blvd",
    city: "Silicon Valley",
    state: "CA",
    pincode: "94000",
    program_info: [],
  },
];

const Merchant = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedMerchant, setSelectedMerchant] = useState(null);
  const [tabValue, setTabValue] = useState(0);

  const handleChangePage = (_event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleTabChange = (_event, newValue) => {
    setTabValue(newValue);
  };

  if (selectedMerchant) {
    return (
      <Box sx={{ p: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => setSelectedMerchant(null)}
          sx={{ mb: 3 }}
        >
          Back
        </Button>

        <Card sx={{ p: 4, mb: 4, borderRadius: 3, boxShadow: 3 }}>
          <Typography variant="h5" fontWeight="bold" color="primary" mb={3}>
            {selectedMerchant.name.toUpperCase()}
          </Typography>
          <Grid container spacing={3}>
            <Grid xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary">
                Merchant ID
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {selectedMerchant.merchant_id}
              </Typography>
            </Grid>
            <Grid xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary">
                KYC Status
              </Typography>
              <Typography
                variant="body1"
                fontWeight="medium"
                color={
                  selectedMerchant.kyc_status === "Approved"
                    ? "success.main"
                    : "warning.main"
                }
              >
                {selectedMerchant.kyc_status}
              </Typography>
            </Grid>
            <Grid xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary">
                Active
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {selectedMerchant.is_active ? "Yes" : "No"}
              </Typography>
            </Grid>
            <Grid xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary">
                MCC
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {selectedMerchant.mcc}
              </Typography>
            </Grid>
          </Grid>
        </Card>

        <Card sx={{ p: 4, mb: 4, borderRadius: 3, boxShadow: 3 }}>
          <Typography variant="h6" fontWeight="bold" color="primary" mb={3}>
            CONTACT INFO
          </Typography>
          <Grid container spacing={3}>
            <Grid xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary">
                Email
              </Typography>
              <Typography variant="body1">{selectedMerchant.email}</Typography>
            </Grid>
            <Grid xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary">
                Phone
              </Typography>
              <Typography variant="body1">
                {selectedMerchant.phone_number}
              </Typography>
            </Grid>
            <Grid xs={12}>
              <Typography variant="subtitle2" color="text.secondary">
                Address
              </Typography>
              <Typography variant="body1">
                {selectedMerchant.address}, {selectedMerchant.city},{" "}
                {selectedMerchant.state} - {selectedMerchant.pincode}
              </Typography>
            </Grid>
          </Grid>
        </Card>

        {selectedMerchant.program_info &&
          selectedMerchant.program_info.length > 0 && (
            <Card sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
              <Typography variant="h6" fontWeight="bold" color="primary" mb={2}>
                PROGRAM DETAILS
              </Typography>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}
              >
                {selectedMerchant.program_info.map((info, idx) => (
                  <Tab label={info.program_category} key={idx} />
                ))}
              </Tabs>

              <Box>
                {selectedMerchant.program_info[tabValue].programs.map(
                  (program, idx) => (
                    <Card key={idx} variant="outlined" sx={{ p: 3, mb: 2 }}>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {program.program_name} ({program.program_code})
                      </Typography>
                      <Button variant="outlined" sx={{ mt: 2 }} color="primary">
                        View Fees
                      </Button>
                    </Card>
                  ),
                )}
              </Box>
            </Card>
          )}
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="primary" mb={3}>
          Merchant Management
        </Typography>

        <TableContainer>
          <Table sx={{ minWidth: 800 }}>
            <TableHead sx={{ bgcolor: "grey.100" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Merchant ID</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Admin</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>MCC</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>KYC Status</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Created Date</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mockMerchants
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => (
                  <TableRow key={row.merchant_id}>
                    <TableCell>{row.merchant_id}</TableCell>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.admin}</TableCell>
                    <TableCell>{row.mcc}</TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        color={
                          row.kyc_status === "Approved"
                            ? "success.main"
                            : row.kyc_status === "Rejected"
                              ? "error.main"
                              : "warning.main"
                        }
                      >
                        {row.kyc_status}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {new Date(row.created_date).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Tooltip title="View Merchant Report">
                        <IconButton
                          color="primary"
                          onClick={() => setSelectedMerchant(row)}
                        >
                          <InfoIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 20]}
          component="div"
          count={mockMerchants.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </Box>
  );
};

export default Merchant;
