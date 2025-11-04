require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');
const requestsRouter = require('./routes/requests');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/api/requests', requestsRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on ${PORT}`));
    