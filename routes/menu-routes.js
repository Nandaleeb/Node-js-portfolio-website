const express = require('express');
const { getMenuPage } = require('../controllers/menu-controller');

const router = express.Router();

router.get('/menu', getMenuPage);

module.exports = router;
