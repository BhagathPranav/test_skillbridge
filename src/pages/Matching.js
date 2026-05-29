// src/pages/Matching.js
import React from 'react';
import { Paper, Typography, Button, Card, CardContent } from '@mui/material';

function Matching() {
  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>Find Matches</Typography>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6">Potential Match</Typography>
          <Typography>Skills: React, Node.js, MongoDB</Typography>
          <Button variant="contained" sx={{ mt: 1 }}>Connect</Button>
        </CardContent>
      </Card>
    </Paper>
  );
}

export default Matching;