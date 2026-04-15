// @ts-nocheck
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  RadioGroup,
  FormControlLabel,
  Radio,
  Divider,
  Stack,
} from "@mui/material";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import Notiflix from "notiflix";

const CardPayment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [amount, setAmount] = useState(0);
  const [merchantId, setMerchantId] = useState("");
  const [orderId, setOrderId] = useState("");
  const [paymentMode, setPaymentMode] = useState("");
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  // Card Form State
  const [cardData, setCardData] = useState({
    cardNumber: "",
    name: "",
    validTo: "",
    cvv: "",
  });

  // UPI Form State
  const [upiData, setUpiData] = useState({
    upiId: "",
  });

  useEffect(() => {
    if (location.state) {
      setAmount(Number(location.state.amount) || 0);
      setMerchantId(location.state.merchantId || "");
      setOrderId(location.state.orderId || "");
    }
  }, [location]);

  const proceedToPayment = () => {
    if (!paymentMode) {
      Notiflix.Notify.warning("Please select a payment method.");
      return;
    }
    Notiflix.Loading.dots("Selecting Gateway...", {
      backgroundColor: "rgba(0,0,0,0.8)",
      svgColor: "#3893da",
    });
    setTimeout(() => {
      Notiflix.Loading.remove();
      setShowPaymentForm(true);
      Notiflix.Notify.success(`${paymentMode} gateway selected successfully.`);
    }, 1000);
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;
    if (name === "cardNumber") {
      formattedValue =
        value
          .replace(/\s/g, "")
          .match(/.{1,4}/g)
          ?.join(" ") || value.replace(/\s/g, "");
    } else if (name === "validTo") {
      let val = value.replace(/\D/g, "");
      if (val.length >= 2) {
        formattedValue = val.slice(0, 2) + "/" + val.slice(2, 4);
      } else {
        formattedValue = val;
      }
    } else if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "");
    }
    setCardData((prev) => ({ ...prev, [name]: formattedValue }));
  };

  const payNow = () => {
    Notiflix.Loading.dots("Processing payment...", {
      backgroundColor: "rgba(0,0,0,0.8)",
      svgColor: "#3893da",
    });
    setTimeout(() => {
      Notiflix.Loading.remove();
      Notiflix.Notify.success("Transaction Success!");
      navigate("/transactions/payment-init");
    }, 1500);
  };

  return (
    <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
      <Card
        sx={{ maxWidth: 500, width: "100%", borderRadius: 3, boxShadow: 3 }}
      >
        <Box
          sx={{
            bgcolor: "primary.main",
            color: "white",
            p: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="h6">Total Amount</Typography>
          <Typography variant="h3" fontWeight="bold">
            {amount}{" "}
            <Typography component="span" variant="h5">
              INR
            </Typography>
          </Typography>
        </Box>

        <CardContent sx={{ p: 4 }}>
          {!showPaymentForm ? (
            <Box>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                Payment Mode
              </Typography>
              <RadioGroup
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
                sx={{ mb: 3 }}
              >
                <Card
                  variant="outlined"
                  sx={{
                    mb: 2,
                    cursor: "pointer",
                    "&:hover": { borderColor: "primary.main" },
                  }}
                >
                  <FormControlLabel
                    value="CARD"
                    control={<Radio />}
                    label={
                      <Stack direction="row" alignItems="center" gap={1}>
                        <CreditCardIcon /> Card
                      </Stack>
                    }
                    sx={{ p: 2, m: 0, width: "100%" }}
                  />
                </Card>
                <Card
                  variant="outlined"
                  sx={{
                    mb: 2,
                    cursor: "pointer",
                    "&:hover": { borderColor: "primary.main" },
                  }}
                >
                  <FormControlLabel
                    value="UPI"
                    control={<Radio />}
                    label={
                      <Stack direction="row" alignItems="center" gap={1}>
                        <PhoneAndroidIcon /> UPI
                      </Stack>
                    }
                    sx={{ p: 2, m: 0, width: "100%" }}
                  />
                </Card>
                <Card
                  variant="outlined"
                  sx={{
                    cursor: "pointer",
                    "&:hover": { borderColor: "primary.main" },
                  }}
                >
                  <FormControlLabel
                    value="NET_BANKING"
                    control={<Radio />}
                    label={
                      <Stack direction="row" alignItems="center" gap={1}>
                        <AccountBalanceWalletIcon /> Net Banking
                      </Stack>
                    }
                    sx={{ p: 2, m: 0, width: "100%" }}
                  />
                </Card>
              </RadioGroup>

              <Button
                variant="contained"
                fullWidth
                size="large"
                disabled={!paymentMode}
                onClick={proceedToPayment}
                sx={{ py: 1.5, borderRadius: 2 }}
              >
                PROCEED
              </Button>
            </Box>
          ) : (
            <Box>
              {paymentMode === "CARD" && (
                <Grid container spacing={3}>
                  <Grid xs={12}>
                    <TextField
                      fullWidth
                      label="Card Number"
                      name="cardNumber"
                      value={cardData.cardNumber}
                      onChange={handleCardChange}
                      inputProps={{ maxLength: 19 }}
                    />
                  </Grid>
                  <Grid xs={12}>
                    <TextField
                      fullWidth
                      label="Name on Card"
                      name="name"
                      value={cardData.name}
                      onChange={handleCardChange}
                    />
                  </Grid>
                  <Grid xs={6}>
                    <TextField
                      fullWidth
                      label="Valid To (MM/YY)"
                      name="validTo"
                      value={cardData.validTo}
                      onChange={handleCardChange}
                      inputProps={{ maxLength: 5 }}
                    />
                  </Grid>
                  <Grid xs={6}>
                    <TextField
                      fullWidth
                      label="CVV"
                      name="cvv"
                      value={cardData.cvv}
                      onChange={handleCardChange}
                      inputProps={{ maxLength: 3 }}
                    />
                  </Grid>
                </Grid>
              )}

              {paymentMode === "UPI" && (
                <Grid container spacing={3}>
                  <Grid xs={12}>
                    <TextField
                      fullWidth
                      label="UPI ID (e.g., name@upi)"
                      value={upiData.upiId}
                      onChange={(e) => setUpiData({ upiId: e.target.value })}
                    />
                  </Grid>
                </Grid>
              )}

              <Divider sx={{ my: 3 }} />

              <Grid container spacing={2}>
                <Grid xs={6}>
                  <Button
                    variant="outlined"
                    fullWidth
                    size="large"
                    onClick={() => setShowPaymentForm(false)}
                  >
                    BACK
                  </Button>
                </Grid>
                <Grid xs={6}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    onClick={payNow}
                    disabled={
                      paymentMode === "CARD"
                        ? !cardData.cardNumber ||
                          !cardData.name ||
                          !cardData.validTo ||
                          !cardData.cvv
                        : !upiData.upiId
                    }
                  >
                    PAY
                  </Button>
                </Grid>
              </Grid>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default CardPayment;
