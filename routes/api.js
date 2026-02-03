const express = require('express');
const router = express.Router();

router.use('/auth', require('./api.auth'));
router.use('/records', require('./api.records'));
router.use('/home', require('./api.home'));
router.use('/profile', require('./api.search'));

module.exports = router;