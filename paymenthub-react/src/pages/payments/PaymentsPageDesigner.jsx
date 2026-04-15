import React from "react";
import { Box } from "@mui/material";

const PaymentsPageDesigner = () => {
  return (
    <Box sx={{ width: "100%", height: "calc(100vh - 20px)" }}>
      <iframe
        id="paymentIframe"
        src="https://payment-admin-ui-c7d6c.web.app/payment_page_designer"
        title="Payments Page Designer"
        style={{
          width: "100%",
          height: "100%",
          minHeight: "600px",
          border: "none",
          display: "block",
        }}
      />
    </Box>
  );
};

export default PaymentsPageDesigner;
