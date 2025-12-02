import React from 'react';
import { Typography, Box, Container } from '@mui/material';

const OpportunitiesPage = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Opportunities
        </Typography>
        <Typography variant="body1">
          Explore various opportunities including jobs, internships, and volunteer positions.
        </Typography>
      </Box>
    </Container>
  );
};

export default OpportunitiesPage;
