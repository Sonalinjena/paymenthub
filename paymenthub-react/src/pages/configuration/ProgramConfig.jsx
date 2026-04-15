import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  MenuItem,
  Autocomplete,
  Chip,
} from "@mui/material";
import { Notify } from "notiflix";

const ProgramConfig = () => {
  const [selectedPrograms, setSelectedPrograms] = useState([]);
  const mockPrograms = [
    "Loyalty Program A",
    "Cashback Program B",
    "Merchant Default",
    "Premium Tier",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    Notify.success("Program configuration linked successfully");
  };

  return (
    <Box sx={{ width: "100%", mb: 4 }}>
      <Typography variant="h5" fontWeight="600" mb={3}>
        Program Configuration
      </Typography>

      <Paper sx={{ width: "100%", borderRadius: 2, p: 4, maxWidth: 800 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Admin Name"
                fullWidth
                variant="outlined"
                disabled
                defaultValue={sessionStorage.getItem("admin") || "Portal Admin"}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Program Category"
                select
                fullWidth
                variant="outlined"
                defaultValue="RETAIL"
              >
                <MenuItem value="RETAIL">Retail</MenuItem>
                <MenuItem value="CORPORATE">Corporate</MenuItem>
                <MenuItem value="VIP">VIP Tier</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <Autocomplete
                multiple
                id="program-select"
                options={mockPrograms}
                value={selectedPrograms}
                onChange={(_, newValue) => setSelectedPrograms(newValue)}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      variant="outlined"
                      label={option}
                      {...getTagProps({ index })}
                    />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    label="Map Programs"
                    placeholder="Select programs to map"
                  />
                )}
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
                Reset
              </Button>
              <Button type="submit" variant="contained" color="primary">
                Map Programs
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default ProgramConfig;
