const express = require('express');
const router = express.Router();
const { bookAppointment, getAppointments, updatePrescription } = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, bookAppointment);
router.get('/', protect, getAppointments);
router.put('/prescription', protect, updatePrescription);

module.exports = router;
