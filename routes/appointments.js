const express = require('express');
const router = express.Router();
const { createAppointment, getAppointments, getAppointment, updateAppointment, deleteAppointment } = require('../controllers/appointmentController');
const { protect } = require('../middleware/auth');

// All appointment routes are protected
router.use(protect);

// GET /api/appointments
router.get('/', getAppointments);
// POST /api/appointments
router.post('/', createAppointment);
// GET /api/appointments/:id
router.get('/:id', getAppointment);
// PUT /api/appointments/:id
router.put('/:id', updateAppointment);
// DELETE /api/appointments/:id
router.delete('/:id', deleteAppointment);

module.exports = router;
