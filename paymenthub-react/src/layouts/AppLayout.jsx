import React from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import SideNav from "../components/SideNav";
import TopNav from "../components/TopNav";
import Breadcrumb from "../components/Breadcrumb";
import { useAppStore } from "../store/useAppStore";

const AppLayout = () => {
  const isCollapsed = useAppStore((state) => state.isCollapsed);

  return (
    <Box
      sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f4f6f8" }}
    >
      <SideNav />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          transition: "margin-left 0.3s ease",
          marginLeft: { xs: 0, sm: isCollapsed ? "80px" : "260px" },
          width: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <TopNav />
        <Box sx={{ p: 4, pt: 11, flexGrow: 1, overflowX: "hidden" }}>
          <Breadcrumb />
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AppLayout;
