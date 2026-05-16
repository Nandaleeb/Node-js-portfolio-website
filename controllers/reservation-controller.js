const Reservation = require('../models/Reservation');


function getReservationPage(req, res) {
  res.render('pages/reservations', {
    pageTitle: 'Request a Tour',
    success: req.query.sent === '1',
    error: null,
    formData: {
      name: '',
      email: '',
      date: '',
      message: ''
    }
  });
}


async function submitReservation(req, res, next) {
  try {
    const formData = {
      name: (req.body.name || '').trim(),
      email: (req.body.email || '').trim(),
      date: (req.body.date || '').trim(),
      message: (req.body.message || '').trim()
    };

    if (!formData.name || !formData.email || !formData.date) {
      return res.status(400).render('pages/reservations', {
        pageTitle: 'Request a Tour',
        success: false,
        error: 'Please fill in all required fields: name, email, and preferred tour date.',
        formData
      });
    }

    await Reservation.create(formData);
    return res.redirect('/reservations?sent=1');
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getReservationPage,
  submitReservation
};
