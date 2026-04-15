import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Avatar,
  Tooltip,
  Menu,
  MenuItem,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import LogoutIcon from "@mui/icons-material/Logout";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";

import avatarLogo from "../assets/avatar2.png";

const TopNav = () => {
  const { isCollapsed, toggleSidebar } = useAppStore();
  const navigate = useNavigate();
  // Using session storage or a mock fallback identical to original snapshot
  const username = sessionStorage.getItem("userName") || "SOVITTESTADM";

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { xs: "100%", sm: `calc(100% - ${isCollapsed ? 80 : 260}px)` },
        ml: { sm: `${isCollapsed ? 80 : 260}px` },
        transition: "width 0.3s ease, margin-left 0.3s ease",
        backgroundColor: "#ffffff",
        color: "#333333",
        boxShadow: "none",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box display="flex" alignItems="center">
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={toggleSidebar}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
        </Box>

        <Box display="flex" flexDirection="row" alignItems="center" gap={1}>
          <Tooltip title="Fullscreen">
            <IconButton onClick={handleFullscreen} color="inherit">
              {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
            </IconButton>
          </Tooltip>

          <Box
            display="flex"
            flexDirection="row"
            alignItems="center"
            onClick={handleMenuOpen}
            sx={{ cursor: "pointer", ml: 2, p: 0.5, borderRadius: 1, "&:hover": { backgroundColor: "#f5f5f5" } }}
          >
            <Avatar src={avatarLogo} sx={{ width: 32, height: 32, mr: 1 }} />
            <Typography
              variant="body2"
              fontWeight="600"
              color="#1976d2"
              sx={{ display: { xs: "none", sm: "block" } }}
            >
              {username}
            </Typography>
            <KeyboardArrowDownIcon fontSize="small" sx={{ color: "#1976d2", ml: 0.5 }} />
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            PaperProps={{
              elevation: 4,
              sx: { mt: 1.5, minWidth: 150 },
            }}
          >
            <MenuItem onClick={handleLogout} sx={{ color: "error.main" }}>
              <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default TopNav;
