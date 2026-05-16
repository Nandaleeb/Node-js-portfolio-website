const express = require('express');

const { getReservationPage, submitReservation } = require('../controllers/reservation-controller');
const requireLogin = require('../middleware/requireLogin');

const router = express.Router();

router.get('/reservations', requireLogin, getReservationPage);
router.post('/reservations', requireLogin, submitReservation);

module.exports = router;
