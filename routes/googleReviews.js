// ========================
// Google Reviews Route
// ========================

// Add this to your server.js routes section

import axios from 'axios';

app.get('/api/google-reviews', async (req, res) => {
  try {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    const placeId = process.env.GOOGLE_PLACE_ID;

    if (!apiKey || !placeId) {
      return res.status(400).json({
        message: 'Google Places API key or Place ID not configured',
        reviews: []
      });
    }

    // Call Google Places API
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews,rating,name&key=${apiKey}&reviews_sort=most_relevant`
    );

    const placeData = response.data.result;
    const reviews = (placeData.reviews || []).map(review => ({
      author: review.author_name,
      rating: review.rating,
      text: review.text,
      time: review.relative_time_description, // e.g., "a month ago"
    }));

    res.status(200).json({
      success: true,
      reviews: reviews,
      businessRating: placeData.rating
    });
  } catch (error) {
    console.error('Error fetching Google reviews:', error);
    res.status(500).json({
      message: 'Error fetching reviews',
      reviews: [],
      error: error.message
    });
  }
});
