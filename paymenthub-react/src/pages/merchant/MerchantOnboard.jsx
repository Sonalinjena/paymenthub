// @ts-nocheck
import React, { useEffect } from "react";
import { Box, Card, Typography, Button } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

const MerchantOnboard = () => {
  useEffect(() => {
    // Mimicking the Angular behavior here where it checks session and opens the link
    const session =
      sessionStorage.getItem("CORE_SESSION") || "dummy_session_for_test";
    if (session) {
      window.open("https://los-go.web.app/", "_blank");
    }
  }, []);

  const openOnboarding = () => {
    window.open("https://los-go.web.app/", "_blank");
  };

  return (
    <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
      <Card
        sx={{
          maxWidth: 500,
          p: 4,
          textAlign: "center",
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Typography variant="h5" fontWeight="bold" color="primary" mb={2}>
          Merchant Onboarding
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          The onboarding process takes place in the external LOS application.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<OpenInNewIcon />}
          onClick={openOnboarding}
          size="large"
          sx={{ py: 1.5, px: 4, borderRadius: 2 }}
        >
          Open LOS Onboarding
        </Button>
      </Card>
    </Box>
  );
};

export default MerchantOnboard;
