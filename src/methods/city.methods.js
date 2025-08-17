const axios = require('axios');


exports.getPollutedCities = async (token, country, page = null, limit = null) => {
    try {
        const BASE_URL = process.env.BASE_URL;
        let params = { country }
        if (page) params.page = page;
        if (limit) params.limit = limit;
        let response = await axios.get(`${BASE_URL}/pollution`, {
            headers: { Authorization: `Bearer ${token}` },
            params
        });
        return response.data;
    } catch (error) {
        console.log(error.status);
        return { error: error.message, status: 500 };
    }
}

// Validate city name
exports.validateCityName = async (cityNames) => {
    return cityNames.filter(({ name }) => {
        const words = name.split(/\s+/);
        return words.every(word => !/[a-z][A-Z]/.test(word));
    });
};

// Add description from Wikipedia API
exports.getCityDescription = async (cityName) => {
  try {
    let wikipedia_base_url = process.env.WIKI_API_URL;
    const response = await axios.get(`${wikipedia_base_url}/${encodeURIComponent(cityName)}`);
    return response.data.extract;
  } catch (error) {
    return null;
  }
}