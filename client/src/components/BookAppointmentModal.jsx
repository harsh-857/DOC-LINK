import { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './ui/Button';
import Input from './ui/Input';
import api from '../services/api';

const BookAppointmentModal = ({ isOpen, onClose, onSuccess }) => {
    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        doctorId: '',
        date: '',
        time: '',
        reason: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isOpen) {
            fetchDoctors();
        }
    }, [isOpen]);

    const fetchDoctors = async () => {
        try {
            const { data } = await api.get('/auth/doctors');
            setDoctors(data);
            if (data.length > 0 && !formData.doctorId) {
                setFormData(prev => ({ ...prev, doctorId: data[0]._id }));
            }
        } catch (err) {
            console.error("Failed to load doctors", err);
            setError("Could not load doctors.");
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // Combine date and time for the backend if needed, or send as is
            // Assuming backend expects a single 'date' ISO string or similar. 
            // The previous code sent 'date' and 'notes'.
            // Let's construct a date object.
            const appointmentDate = new Date(`${formData.date}T${formData.time}`);

            await api.post('/appointments', {
                doctorId: formData.doctorId,
                date: appointmentDate.toISOString(),
                notes: formData.reason
            });

            onSuccess();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to book appointment');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
                >
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="text-xl font-bold text-slate-800">Book Appointment</h3>
                        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                            <X size={24} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 space-y-4">
                        {error && (
                            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Select Doctor</label>
                            <div className="relative">
                                <select
                                    name="doctorId"
                                    value={formData.doctorId}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none bg-white"
                                    required
                                >
                                    {doctors.map(doc => (
                                        <option key={doc._id} value={doc._id}>Dr. {doc.name}</option>
                                    ))}
                                    {doctors.length === 0 && <option disabled>Loading doctors...</option>}
                                </select>
                                <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Date</label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                    <Calendar className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Time</label>
                                <div className="relative">
                                    <input
                                        type="time"
                                        name="time"
                                        value={formData.time}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        required
                                    />
                                    <Clock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Reason for Visit</label>
                            <div className="relative">
                                <textarea
                                    name="reason"
                                    value={formData.reason}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 min-h-[100px]"
                                    placeholder="Briefly obtain your symptoms..."
                                    required
                                />
                                <FileText className="absolute left-3 top-3.5 text-slate-400" size={18} />
                            </div>
                        </div>

                        <div className="pt-2">
                            <Button
                                type="submit"
                                className="w-full shadow-lg shadow-primary/20"
                                isLoading={loading}
                            >
                                Confirm Booking
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default BookAppointmentModal;
