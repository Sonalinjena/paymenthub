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
  Chip,
} from "@mui/material";
import EditNoteIcon from "@mui/icons-material/EditNote";

// Mock data
const mockTasks = [
  {
    merchantId: "M-1003",
    applicationId: "APP-9988",
    name: "StartUp Inc",
    email: "hello@startup.inc",
    appnStatus: "CREATED",
    createdDate: "2026-04-12T09:10:00",
  },
  {
    merchantId: "M-1004",
    applicationId: "APP-9989",
    name: "Data Systems",
    email: "admin@datasys.io",
    appnStatus: "COMPLETED",
    createdDate: "2026-04-11T14:20:00",
  },
];

const MerchantApproval = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (_event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const openForm = (task) => {
    console.log("Opening form for:", task);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="primary" mb={3}>
          Merchant Approval Tasks
        </Typography>

        {mockTasks.length > 0 ? (
          <>
            <TableContainer>
              <Table sx={{ minWidth: 800 }}>
                <TableHead sx={{ bgcolor: "grey.100" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold" }}>
                      Merchant ID
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>
                      Application ID
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>
                      Merchant Name
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Email</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>
                      Onboard Status
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>
                      Created On
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Approve</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockTasks
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((row) => (
                      <TableRow key={row.merchantId}>
                        <TableCell>{row.merchantId}</TableCell>
                        <TableCell>{row.applicationId}</TableCell>
                        <TableCell>{row.name}</TableCell>
                        <TableCell>{row.email}</TableCell>
                        <TableCell>
                          <Chip
                            label={row.appnStatus}
                            color={
                              row.appnStatus === "COMPLETED"
                                ? "success"
                                : "primary"
                            }
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          {new Date(row.createdDate).toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Tooltip title="Open Form">
                            <IconButton
                              color="primary"
                              onClick={() => openForm(row)}
                            >
                              <EditNoteIcon />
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
              count={mockTasks.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </>
        ) : (
          <Typography
            variant="body1"
            textAlign="center"
            py={4}
            color="text.secondary"
          >
            No user tasks found.
          </Typography>
        )}
      </Card>
    </Box>
  );
};

export default MerchantApproval;
