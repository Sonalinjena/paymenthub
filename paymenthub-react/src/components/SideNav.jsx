import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  IconButton,
  Collapse,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

// Icons
import HomeIcon from "@mui/icons-material/Home";
import SettingsIcon from "@mui/icons-material/Settings";
import ReceiptIcon from "@mui/icons-material/Receipt";
import AssessmentIcon from "@mui/icons-material/Assessment";
import PaymentIcon from "@mui/icons-material/Payment";
import StorefrontIcon from "@mui/icons-material/Storefront";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import SecurityIcon from "@mui/icons-material/Security";
import SyncIcon from "@mui/icons-material/Sync";

import { useAppStore } from "../store/useAppStore";
import jioLogo from "../assets/jio.png";

const drawerWidth = 260;
const collapsedWidth = 80;

const SideNav = () => {
  const { isCollapsed, toggleSidebar } = useAppStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [menuStates, setMenuStates] = useState({
    configuration: false,
    billing: false,
    reports: false,
    merchantMgmt: false,
    rental: false,
  });

  const toggleMenu = (menu) => {
    setMenuStates((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const userRole = sessionStorage.getItem("user_role") || "ROLE_ADMIN"; 

  const handleNav = (path) => {
    navigate(path);
  };

  const isActive = (routePath) => {
    return location.pathname.includes(routePath);
  };

  // Reusable Nav Item
  const NavItem = ({ name, path, icon, nested = false, condition = true }) => {
    if (!condition) return null;
    const active = isActive(path);
    return (
      <ListItem disablePadding sx={{ mb: 0.5, pl: nested ? (isCollapsed ? 0 : 3) : 0 }}>
        <ListItemButton
          onClick={() => handleNav(path)}
          selected={active}
          sx={{
            borderRadius: 2,
            justifyContent: isCollapsed ? "center" : "flex-start",
            px: isCollapsed ? 1 : 2,
            "&.Mui-selected": {
              backgroundColor: "rgba(33, 150, 243, 0.08)",
              "&:hover": { backgroundColor: "rgba(33, 150, 243, 0.12)" },
            },
            "&:hover": { backgroundColor: "rgba(0,0,0,0.04)" },
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: isCollapsed ? 0 : 2,
              justifyContent: "center",
              color: active ? "#1976d2" : "#718096",
            }}
          >
            {icon}
          </ListItemIcon>
          {!isCollapsed && (
            <ListItemText
              primary={name}
              primaryTypographyProps={{
                fontSize: "0.85rem",
                fontWeight: active ? 600 : 500,
                color: active ? "#1976d2" : "#4a5568",
              }}
            />
          )}
        </ListItemButton>
      </ListItem>
    );
  };

  // Reusable Nav Group
  const NavGroup = ({ name, id, icon, children }) => {
    const isOpen = menuStates[id];
    return (
      <>
        <ListItem disablePadding sx={{ mb: 0.5 }}>
          <ListItemButton
            onClick={() => toggleMenu(id)}
            sx={{
              borderRadius: 2,
              justifyContent: isCollapsed ? "center" : "flex-start",
              px: isCollapsed ? 1 : 2,
              "&:hover": { backgroundColor: "rgba(0,0,0,0.04)" },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: isCollapsed ? 0 : 2,
                justifyContent: "center",
                color: "#718096",
              }}
            >
              {icon}
            </ListItemIcon>
            {!isCollapsed && (
              <ListItemText
                primary={name}
                primaryTypographyProps={{ fontSize: "0.85rem", fontWeight: 500, color: "#4a5568" }}
              />
            )}
            {!isCollapsed && (isOpen ? <ExpandLess sx={{ color: "#a0aec0" }} /> : <ExpandMore sx={{ color: "#a0aec0" }} />)}
          </ListItemButton>
        </ListItem>
        <Collapse in={isOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {children}
          </List>
        </Collapse>
      </>
    );
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: isCollapsed ? collapsedWidth : drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: isCollapsed ? collapsedWidth : drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#ffffff",
          color: "#4a5568",
          transition: "width 0.3s ease",
          overflowX: "hidden",
          borderRight: "1px solid #e2e8f0",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: isCollapsed ? "center" : "space-between",
          p: 2,
          height: 64,
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        {!isCollapsed && (
          <img src={jioLogo} alt="Logo" style={{ maxHeight: "30px", marginLeft: "8px" }} />
        )}
        <IconButton onClick={toggleSidebar} sx={{ color: "#718096" }}>
          <MenuOpenIcon sx={{ transform: isCollapsed ? "rotate(180deg)" : "none", transition: "0.3s" }} />
        </IconButton>
      </Box>

      <List sx={{ pt: 2, px: isCollapsed ? 1 : 2 }}>
        <NavItem name="Dashboard" path="/home" icon={<HomeIcon />} />
        
        <NavItem name="Program creation" path="/configuration/program" icon={<AssessmentIcon />} />

        <NavGroup name="Configuration" id="configuration" icon={<SettingsIcon />}>
          <NavItem name="Program Configuration" path="/configuration/prog-config" nested />
        </NavGroup>

        <NavGroup name="Fee Management" id="billing" icon={<ReceiptIcon />}>
          <NavItem name="Fee Constructor" path="/billing/fee-con" nested />
          <NavItem name="Fee Mapping" path="/billing/fee-mapping" nested />
        </NavGroup>

        <NavGroup name="Reports" id="reports" icon={<AssessmentIcon />}>
          <NavItem name="Settlement" path="/reports/settlement-and-reconciliation" nested />
          <NavItem name="Unified Transaction Reporting" path="/reports/unified-transaction-reporting" nested />
          <NavItem name="Program Level Success Rate" path="/reports/bank-level-success-rate" nested />
          <NavItem name="Mandate Performance" path="/reports/mandate-performance" nested />
          <NavItem name="Compliance Reporting Module" path="/reports/compliance-reporting-module" nested />
          <NavItem name="Chargeback Report" path="/reports/chargeback-report" nested />
          <NavItem name="Latency And Performance" path="/reports/latency-and-performance" nested />
          <NavItem name="Operational Health Data" path="/reports/opertional-health" nested />
        </NavGroup>

        <NavItem name="Transactions" path="/transactions/payment-init" icon={<PaymentIcon />} />

        <NavGroup name="Merchant" id="merchantMgmt" icon={<StorefrontIcon />}>
          <NavItem name="Merchant Management" path="/merchant/merchant-mgmt" nested />
          <NavItem name="Merchant Onboard" path="/merchant/merchant-onboard" nested condition={userRole === "ROLE_RETAILER"} />
          <NavItem name="Merchant Approval" path="/merchant/merchant-approval" nested condition={userRole === "ROLE_ADMIN"} />
        </NavGroup>

        <NavItem name="Antifraud" path="/antifraud" icon={<SecurityIcon />} />
        <NavItem name="Payment Page" path="/payments/payments-page-designer" icon={<PaymentIcon />} />

        <NavGroup name="Rental" id="rental" icon={<LocalAtmIcon />}>
          <NavItem name="Rental Management" path="/rental/rental-ledger" nested />
          <NavItem name="Rental Report" path="/rental/rental-report" nested />
        </NavGroup>

        <NavItem name="Reconciliation" path="/reconciliation" icon={<SyncIcon />} />
      </List>
    </Drawer>
  );
};

export default SideNav;
