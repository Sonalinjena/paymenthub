import React from "react";
import {
  Box,
  Grid,
  Card,
  CardHeader,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Legend,
} from "recharts";

import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import SyncAltIcon from "@mui/icons-material/SyncAlt";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PieChartIcon from "@mui/icons-material/PieChart";

/* ---------------- DATA ---------------- */

const transactionVolumeData = [
  { name: "Nov 1", value: 1200 },
  { name: "Nov 2", value: 1500 },
  { name: "Nov 3", value: 1350 },
  { name: "Nov 4", value: 900 },
  { name: "Nov 5", value: 2100 },
  { name: "Nov 6", value: 1800 },
  { name: "Nov 7", value: 2300 },
  { name: "Nov 8", value: 1600 },
  { name: "Nov 9", value: 1900 },
  { name: "Nov 10", value: 2500 },
  { name: "Nov 11", value: 2200 },
  { name: "Nov 12", value: 2800 },
];

const transactionStatusData = [
  { name: "Success", value: 1182 },
  { name: "Failed", value: 20 },
  { name: "Pending", value: 2 },
];

const MOCK_DATA = [
  { orderId: "89G45", customer: "John Doe", status: "Success", amount: 120.5, date: "12 Nov 2025" },
  { orderId: "34T21", customer: "Jane Smith", status: "Pending", amount: 45.0, date: "12 Nov 2025" },
  { orderId: "98R88", customer: "Mike Johnson", status: "Failed", amount: 210.0, date: "11 Nov 2025" },
  { orderId: "12A09", customer: "Sarah Brown", status: "Success", amount: 78.25, date: "11 Nov 2025" },
  { orderId: "55H12", customer: "David Lee", status: "Success", amount: 99.99, date: "10 Nov 2025" },
];

const COLORS = ["#2196f3", "#4caf50", "#f44336", "#ffa000"];

const STATUS_COLORS = {
  Success: "#2196f3",
  Failed: "#f44336",
  Pending: "#ffa000",
};

/* ---------------- KPI CARDS ---------------- */

const KPI_CARDS = [
  {
    title: "Total Revenue",
    value: "₹42,567.89",
    icon: <AttachMoneyIcon sx={{ color: "#fff" }} />,
    bg: "#2196f3",
  },
  {
    title: "Total Transactions",
    value: "1,204",
    icon: <SyncAltIcon sx={{ color: "#fff" }} />,
    bg: "#1e88e5",
  },
  {
    title: "Success Rate",
    value: "98.2%",
    icon: <CheckCircleIcon sx={{ color: "#fff" }} />,
    bg: "#4caf50",
  },
  {
    title: "Avg. Order Value",
    value: "₹35.35",
    icon: <PieChartIcon sx={{ color: "#fff" }} />,
    bg: "#9c27b0",
  },
];

/* ---------------- STATUS BADGE ---------------- */

const StatusBadge = ({ status }) => {
  const bg =
    status === "Success"
      ? "rgba(76,175,80,0.15)"
      : status === "Pending"
      ? "rgba(255,160,0,0.15)"
      : "rgba(244,67,54,0.15)";

  const color =
    status === "Success"
      ? "#2e7d32"
      : status === "Pending"
      ? "#f57c00"
      : "#d32f2f";

  return (
    <Box
      sx={{
        px: 1.5,
        py: 0.5,
        borderRadius: "20px",
        fontSize: "0.75rem",
        fontWeight: "bold",
        backgroundColor: bg,
        color,
        display: "inline-block",
      }}
    >
      {status}
    </Box>
  );
};

/* ---------------- MAIN COMPONENT ---------------- */

const Home = () => {
  return (
    <Box
      sx={{
        width: "100%",
        px: 0,   // removed left spacing
        py: 2,
        ml: 0,   // ensure no left margin
      }}
    >
      {/* Parent Wrapper */}
      <Box
        sx={{
          width: "100%",
          borderRadius: 3,
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          p: 2,
          backgroundColor: "#fff",
        }}
      >
        {/* KPI CARDS */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {KPI_CARDS.map((kpi, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Card sx={{ p: 2, display: "flex", alignItems: "center", borderRadius: 3 }}>
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    background: kpi.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                  }}
                >
                  {kpi.icon}
                </Box>

                <Box>
                  <Typography variant="body2" color="text.secondary">
                    {kpi.title}
                  </Typography>
                  <Typography fontWeight="600">{kpi.value}</Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* CHARTS */}
        <Grid container spacing={3} sx={{ mt: 1, mb: 3 }}>
          {/* BAR CHART */}
          <Grid item xs={12} lg={8} sx={{ display: "flex" }}>
            <Card
              sx={{
                flex: 1,
                borderRadius: 3,
                p: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                width: 500,
              }}
            >
              <Box>
                <Typography fontWeight="600">Transaction Volume</Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  Last 30 Days
                </Typography>
              </Box>

              <Box sx={{ height: 300, width: "100%", mt: 2 }}>
                <ResponsiveContainer width="95%" height="100%">
                  <BarChart data={transactionVolumeData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <RechartsTooltip />

                    <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={30}>
                      {transactionVolumeData.map((_, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </Card>
          </Grid>

          {/* PIE CHART */}
          <Grid item xs={12} lg={4} sx={{ display: "flex" }}>
            <Card
              sx={{
                flex: 1,
                borderRadius: 3,
                p: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                width: 300,
              }}
            >
              <Box>
                <Typography fontWeight="600">Transactions by Status</Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  All Time
                </Typography>
              </Box>

              <Box sx={{ height: 300, width: "100%", mt: 2 }}>
                <ResponsiveContainer width="90%" height="100%">
                  <PieChart>
                    <Pie
                      data={transactionStatusData}
                      innerRadius={75}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {transactionStatusData.map((entry, index) => (
                        <Cell key={index} fill={STATUS_COLORS[entry.name]} />
                      ))}
                    </Pie>

                    <RechartsTooltip />
                    <Legend verticalAlign="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </Card>
          </Grid>
        </Grid>

        {/* TABLE */}
        <Card sx={{ borderRadius: 3 }}>
          <CardHeader title="Recent Transactions" />

          <TableContainer component={Paper} sx={{ boxShadow: "none" }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Order ID</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Date</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {MOCK_DATA.map((row, i) => (
                  <TableRow key={i}>
                    <TableCell>{row.orderId}</TableCell>
                    <TableCell>{row.customer}</TableCell>
                    <TableCell>
                      <StatusBadge status={row.status} />
                    </TableCell>
                    <TableCell>₹ {row.amount}</TableCell>
                    <TableCell>{row.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Box>
    </Box>
  );
};

export default Home;