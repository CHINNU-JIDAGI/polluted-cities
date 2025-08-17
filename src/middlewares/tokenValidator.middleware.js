const axios = require('axios');


exports.validateToken = async (req, res, next) => {
    try {
        const BASE_URL = process.env.BASE_URL;
        const refreshToken = 'xyz456';

        let newToken = await axios.post(`${BASE_URL}/auth/refresh`, {
            refreshToken: refreshToken
        });

        if (newToken.data.error) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        req.headers.token = newToken.data.token;
        next();
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}