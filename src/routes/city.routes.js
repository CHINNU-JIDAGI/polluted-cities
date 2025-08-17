const express = require('express');
const router = express.Router();
const cityController = require('./../controllers/city.controller');
const tokenValidator = require('./../middlewares/tokenValidator.middleware');

router.get('/', tokenValidator.validateToken, cityController.getCities);

module.exports = router;