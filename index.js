const express = require('express');
const app = express();
const dotenv = require('dotenv');
const bodyParser = require('body-parser');

dotenv.config();

const PORT = process.env.PORT;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// City routers
const cityRouter = require('./src/routes/city.routes');
app.use('/api/cities', cityRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
