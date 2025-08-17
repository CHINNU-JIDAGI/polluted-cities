const cityMethods = require('./../methods/city.methods');
const NodeCache = require("node-cache");

const cache = new NodeCache({ stdTTL: 300 }); // cache for 5 minutes


exports.getCities = async (req, res) => {
    try {
        let country = req.query.country;
        let page = req.query.page || null;
        let limit = req.query.limit || null;

        const cacheKey = `data-${country}-${page}-${limit}`;

        // Check cache
        const cachedData = cache.get(cacheKey);
        if (cachedData) {
            return res.status(200).json(cachedData);
        }

        let updatedCities = [];

        let token = req.headers.token;
        let pollutedCities = await cityMethods.getPollutedCities(token, country, page, limit);
        if (pollutedCities.error) {
            return res.status(pollutedCities.status).json(pollutedCities);
        }

        updatedCities.push(...pollutedCities.results);

        if (pollutedCities.meta.totalPages > 1) {
            for (let i = 2; i <= pollutedCities.meta.totalPages; i++) {
                pollutedCities = await cityMethods.getPollutedCities(token, country, i, limit);
                updatedCities.push(...pollutedCities.results);
            }
        }

        // Validate city names
        let validatedCities = await cityMethods.validateCityName(updatedCities);

        // Convert country codes to names
        const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
        let countryName = regionNames.of(country);
        
        // add country name to each city object
        validatedCities = validatedCities.map(city => {
            return { ...city, country: countryName };
        });


        // add description from wikipedia API
        let citiesWithDescription = await Promise.all(validatedCities.map(async (city) => {
            let description = await cityMethods.getCityDescription(city.name);
            return { ...city, description };
        }));

        let citiesObj = {
            page: page,
            limit: limit,
            total: citiesWithDescription.length,
            cities: []
        };

        // depending on page and limit push cities to the cities array
        if (page && limit) {
            citiesObj.cities = citiesWithDescription.slice((page - 1) * limit, page * limit);
        } else {
            citiesObj.cities = citiesWithDescription;
        }

        cache.set(cacheKey, citiesObj); // Store in cache
        return res.status(200).json(citiesObj);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}