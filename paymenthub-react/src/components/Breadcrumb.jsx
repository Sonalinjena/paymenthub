import React from "react";
import { Breadcrumbs, Link, Typography, Box } from "@mui/material";
import { useLocation, Link as RouterLink } from "react-router-dom";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  // If we are at root or just /home, maybe we don't need a deep breadcrumb, 
  // but let's render it anyway for parity.
  if (pathnames.length === 0) return null;

  const capitalize = (str) => {
    return str
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Typography variant="h5" fontWeight="600" color="text.primary">
        {capitalize(pathnames[pathnames.length - 1])}
      </Typography>

      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
      >
        <Link
          component={RouterLink}
          underline="hover"
          color="inherit"
          to="/"
          sx={{ fontSize: "0.9rem" }}
        >
          Home
        </Link>
        {pathnames.map((value, index) => {
          const isLast = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;

          return isLast ? (
            <Typography color="text.primary" key={to} sx={{ fontSize: "0.9rem" }}>
              {capitalize(value)}
            </Typography>
          ) : (
            <Link
              component={RouterLink}
              underline="hover"
              color="inherit"
              to={to}
              key={to}
              sx={{ fontSize: "0.9rem" }}
            >
              {capitalize(value)}
            </Link>
          );
        })}
      </Breadcrumbs>
    </Box>
  );
};

export default Breadcrumb;
