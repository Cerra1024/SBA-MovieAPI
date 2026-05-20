const axios = require('axios');

const searchMovies = async (req, res) => {
  const title = req.query.title;

  if (!title) {
    return res.status(400).json({
      error: 'Title query parameter is required',
    });
  }

  try {
    const response = await axios.get('http://www.omdbapi.com/', {
      params: {
        s: title,
        apikey: process.env.OMDB_API_KEY,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error('Search error:', error.message);

    res.status(500).json({
      error: 'Failed to fetch movies',
    });
  }
};

const getMovieDetails = async (req, res) => {
  const movieId = req.params.id;

  try {
    const response = await axios.get('http://www.omdbapi.com/', {
      params: {
        i: movieId,
        apikey: process.env.OMDB_API_KEY,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error('Details error:', error.message);

    res.status(500).json({
      error: 'Failed to fetch movie details',
    });
  }
};

module.exports = {
  searchMovies,
  getMovieDetails,
};
