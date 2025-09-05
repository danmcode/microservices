const express = require('express');
const config = require('../config');

const app = express();
const user = require('./components/user/network');

// Routing
app.use('/api/user', user);

app.listen(config.api.port, () => {
    console.log(`API listening on http://${config.api.host}:${config.api.port}`);
});
