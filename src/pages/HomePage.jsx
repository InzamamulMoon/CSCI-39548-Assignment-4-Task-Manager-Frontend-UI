import React from "react";
import { Container, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const HomePage = () => (
  <Container sx={{ textAlign: "center", marginTop: 8 }}>
    <Typography variant="h2" gutterBottom>Task Manager</Typography>
    <Typography variant="h5" gutterBottom>Your Name Here</Typography>
    <Box sx={{ marginTop: 4 }}>
      <Button variant="contained" color="primary" component={Link} to="/tasks">
        View Tasks
      </Button>
    </Box>
  </Container>
);

export default HomePage;
