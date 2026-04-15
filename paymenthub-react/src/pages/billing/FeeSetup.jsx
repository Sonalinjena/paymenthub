import React from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  MenuItem,
} from "@mui/material";
import { Notify } from "notiflix";

const FeeSetup = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    Notify.success("Fee setup configuration saved successfully");
  };

  return (
    <Box sx={{ width: "100%", mb: 4 }}>
      <Typography variant="h5" fontWeight="600" mb={3}>
        Fee Setup Configuration
      </Typography>

      <Paper sx={{ width: "100%", borderRadius: 2, p: 4, maxWidth: 800 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Program Code"
                fullWidth
                variant="outlined"
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Transaction Type"
                select
                fullWidth
                variant="outlined"
                defaultValue="IMPS"
              >
                <MenuItem value="IMPS">IMPS</MenuItem>
                <MenuItem value="NEFT">NEFT</MenuItem>
                <MenuItem value="RTGS">RTGS</MenuItem>
                <MenuItem value="UPI">UPI</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Fee Model"
                select
                fullWidth
                variant="outlined"
                defaultValue="FIXED"
              >
                <MenuItem value="FIXED">Flat Fixed</MenuItem>
                <MenuItem value="PERCENTAGE">Percentage</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Fee Value"
                type="number"
                fullWidth
                variant="outlined"
                required
              />
            </Grid>

            <Grid
              item
              xs={12}
              display="flex"
              justifyContent="flex-end"
              gap={2}
              mt={2}
            >
              <Button variant="outlined" color="secondary">
                Cancel
              </Button>
              <Button type="submit" variant="contained" color="primary">
                Save Setup
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default FeeSetup;
