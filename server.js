require('dotenv').config();
const express = require('express');
require('./db/connection');

const app = express();

const app = express();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});