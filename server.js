require('dotenv').config();

const express = require('express');
const movieRoutes = require('./routes/movieRoutes');

const app = express();
const PORT = 3001;

app.get('/', (req, res) => {
  res.send('Movie Finder API is running');
});

app.use('/api', movieRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});