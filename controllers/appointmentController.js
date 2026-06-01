const Appointment = require('../models/Appointment');

// Create appointment
const createAppointment = async (req, res, next) => {
  try {
    const { title, description, date, durationMinutes } = req.body;
    if (!title || !date) return res.status(400).json({ message: 'title and date are required' });

    const appointment = new Appointment({
      title,
      description,
      date,
      durationMinutes,
      user: req.user.id
    });
    await appointment.save();
    res.status(201).json(appointment);
  } catch (err) {
    next(err);
  }
};

// Get all appointments (with optional filtering / sorting)
const getAppointments = async (req, res, next) => {
  try {
    const { status, sortBy, from, to } = req.query;
    const filter = { user: req.user.id };
    if (status) filter.status = status;
    if (from || to) filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);

    let query = Appointment.find(filter).populate('user', 'name email');
    if (sortBy) query = query.sort(sortBy);

    const items = await query.exec();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

// Get single appointment
const getAppointment = async (req, res, next) => {
  try {
    const appt = await Appointment.findOne({ _id: req.params.id, user: req.user.id }).populate('user', 'name email');
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appt);
  } catch (err) {
    next(err);
  }
};

// Update appointment
const updateAppointment = async (req, res, next) => {
  try {
    const appt = await Appointment.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appt);
  } catch (err) {
    next(err);
  }
};

// Delete appointment
const deleteAppointment = async (req, res, next) => {
  try {
    const appt = await Appointment.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    res.json({ message: 'Appointment deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createAppointment, getAppointments, getAppointment, updateAppointment, deleteAppointment };
