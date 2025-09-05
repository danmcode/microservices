const express = require('express');
const { success } = require('../../../network/response');

const router = express.Router();

router.get('/', (req, res) => {
    success(req, res, 'User list');
});

module.exports = router;
