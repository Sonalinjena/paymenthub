// @ts-nocheck
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  MenuItem,
  Button,
  Grid,
} from "@mui/material";
import Notiflix from "notiflix";

const PayCapture = () => {
  const navigate = useNavigate();
  const [mccList, setMccList] = useState([]);
  const [formData, setFormData] = useState({
    amount: "",
    merchantId: "",
    currency: "INR",
    description: "",
  });

  useEffect(() => {
    // Mock MCC list fetch
    setMccList(["M123", "M124", "M125"]);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const isFormValid = formData.amount && formData.merchantId;

  const submitCapture = () => {
    if (isFormValid) {
      Notiflix.Loading.dots("...", {
        backgroundColor: "rgba(0,0,0,0.8)",
        svgColor: "#3893da",
      });
      // Mock API call simulation
      setTimeout(() => {
        Notiflix.Loading.remove();
        Notiflix.Notify.success("Payment Initialized!");
        navigate("/transactions/card-payment", {
          state: {
            amount: formData.amount,
            merchantId: formData.merchantId,
            orderId: "100156",
          },
        });
      }, 1000);
    }
  };

  return (
    <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
      <Card
        sx={{ maxWidth: 600, width: "100%", borderRadius: 3, boxShadow: 3 }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h5"
            fontWeight="bold"
            mb={3}
            color="primary.main"
          >
            Generate Payment
          </Typography>

          <Grid container spacing={3}>
            <Grid xs={12} sm={6}>
              <TextField
                fullWidth
                label="Amount"
                name="amount"
                type="number"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </Grid>

            <Grid xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Currency"
                name="currency"
                value={formData.currency}
                onChange={handleChange}
              >
                <MenuItem value="INR">INR</MenuItem>
                <MenuItem value="USD">USD</MenuItem>
              </TextField>
            </Grid>

            <Grid xs={12}>
              <TextField
                select
                fullWidth
                label="Merchant ID"
                name="merchantId"
                value={formData.merchantId}
                onChange={handleChange}
                required
              >
                {mccList.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                multiline
                rows={2}
                value={formData.description}
                onChange={handleChange}
              />
            </Grid>

            <Grid xs={12}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                size="large"
                disabled={!isFormValid}
                onClick={submitCapture}
                sx={{ mt: 2, py: 1.5, borderRadius: 2 }}
              >
                Generate Payment
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PayCapture;
