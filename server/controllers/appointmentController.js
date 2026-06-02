const Appointment = require('../models/Appointment');
const User = require('../models/User');

exports.bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, notes } = req.body;

        const doctor = await User.findById(doctorId);
        if (!doctor || doctor.role !== 'doctor') {
            return res.status(404).json({ message: 'Doctor not found' });
        }

        const appointment = await Appointment.create({
            patient: req.user._id,
            doctor: doctorId,
            date,
            notes
        });

        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAppointments = async (req, res) => {
    try {
        let query;

        // If user is patient, show their appointments
        if (req.user.role === 'patient') {
            query = { patient: req.user._id };
        }
        // If user is doctor, show appointments with them
        else if (req.user.role === 'doctor') {
            query = { doctor: req.user._id };
        } else {
            // Admin can see all
            query = {};
        }

        const appointments = await Appointment.find(query)
            .populate('patient', 'name email')
            .populate('doctor', 'name email')
            .sort({ date: 1 });

        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updatePrescription = async (req, res) => {
    try {
        const { appointmentId, prescription } = req.body;

        const appointment = await Appointment.findById(appointmentId);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        // Verify user is the doctor for this appointment
        if (appointment.doctor.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        appointment.prescription = prescription;
        appointment.status = 'completed'; // Auto-complete appointment
        await appointment.save();

        res.json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
