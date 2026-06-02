import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Calendar, Video, FileText, User, Plus, Search } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import BookAppointmentModal from '../components/BookAppointmentModal';

const PatientDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const fetchAppointments = useCallback(async () => {
        try {
            const { data } = await api.get('/appointments');
            setAppointments(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAppointments();
    }, [fetchAppointments]);

    const joinRoom = (appointmentId) => {
        navigate(`/room/${appointmentId}`);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Welcome Back, {user?.name.split(' ')[0]} 👋</h1>
                    <p className="text-slate-500">Manage your health and upcoming consultations.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" size="sm">
                        <FileText size={18} className="mr-2" />
                        Medical Records
                    </Button>
                    <Button onClick={() => setIsBookingModalOpen(true)}>
                        <Plus size={18} className="mr-2" />
                        Book Appointment
                    </Button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="p-6 border-l-4 border-l-primary flex items-center justify-between">
                    <div>
                        <p className="text-slate-500 font-medium">Upcoming Appointments</p>
                        <h3 className="text-2xl font-bold text-slate-800">{loading ? '...' : appointments.filter(a => a.status === 'scheduled').length}</h3>
                    </div>
                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                        <Calendar size={24} />
                    </div>
                </Card>
                <Card className="p-6 border-l-4 border-l-secondary flex items-center justify-between">
                    <div>
                        <p className="text-slate-500 font-medium">Prescriptions</p>
                        <h3 className="text-2xl font-bold text-slate-800">12</h3>
                    </div>
                    <div className="p-3 bg-secondary/10 rounded-full text-secondary">
                        <FileText size={24} />
                    </div>
                </Card>
                <Card className="p-6 border-l-4 border-l-accent flex items-center justify-between">
                    <div>
                        <p className="text-slate-500 font-medium">Health Score</p>
                        <h3 className="text-2xl font-bold text-slate-800">Good</h3>
                    </div>
                    <div className="p-3 bg-accent/10 rounded-full text-accent">
                        <User size={24} />
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content - Appointments */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-bold text-slate-900">Your Appointments</h2>
                        <div className="w-64">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    placeholder="Search appointments..."
                                />
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2].map(i => (
                                <div key={i} className="h-40 bg-slate-100 animate-pulse rounded-xl"></div>
                            ))}
                        </div>
                    ) : appointments.length > 0 ? (
                        appointments.map((apt) => (
                            <Card key={apt._id} className="p-6 flex flex-col md:flex-row gap-6 transition-all hover:shadow-lg">
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-xl">
                                        {new Date(apt.date).getDate()}
                                    </div>
                                    <div className="text-center text-xs font-bold text-slate-500 mt-2 uppercase">
                                        {new Date(apt.date).toLocaleString('default', { month: 'short' })}
                                    </div>
                                </div>
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg text-slate-900">Dr. {apt.doctor?.name || 'Assigned Doctor'}</h3>
                                            <p className="text-slate-500 font-medium text-sm flex items-center mt-1">
                                                <Calendar size={14} className="mr-1" />
                                                {new Date(apt.date).toLocaleDateString()} at {apt.time}
                                            </p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                                            ${apt.status === 'scheduled' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}
                                        `}>
                                            {apt.status}
                                        </span>
                                    </div>
                                    <p className="text-slate-600 mt-3 text-sm line-clamp-2">
                                        Reason: {apt.reason || 'General Checkup'}
                                    </p>

                                    <div className="mt-4 pt-4 border-t border-slate-100 flex gap-3">
                                        <Button
                                            size="sm"
                                            onClick={() => joinRoom(apt._id)}
                                            className="flex-1"
                                        >
                                            <Video size={16} className="mr-2" />
                                            Join Video Call
                                        </Button>
                                        <Button variant="outline" size="sm" className="flex-1">
                                            Reschedule
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))
                    ) : (
                        <Card className="p-12 text-center text-slate-500">
                            <Calendar size={48} className="mx-auto mb-4 opacity-20" />
                            <p className="text-lg">No appointments scheduled.</p>
                            <Button
                                variant="ghost"
                                className="mt-2 text-primary"
                                onClick={() => setIsBookingModalOpen(true)}
                            >
                                Book your first visit
                            </Button>
                        </Card>
                    )}
                </div>

                {/* Sidebar - Quick Actions & Notifications */}
                <div className="space-y-6">
                    <Card className="p-6 bg-teal-700 text-white">
                        <h3 className="font-bold text-lg mb-2">Need a Doctor Now?</h3>
                        <p className="text-teal-100 text-sm mb-6">Connect with available specialists instantly for urgent concerns.</p>
                        <Button
                            className="w-full bg-white text-teal-800 hover:bg-slate-100 shadow-none border-none"
                            onClick={() => setIsBookingModalOpen(true)}
                        >
                            Find Doctor
                        </Button>
                    </Card>

                    <Card className="p-6">
                        <h3 className="font-bold text-slate-900 mb-4">Notifications</h3>
                        <div className="space-y-4">
                            {[
                                { title: 'Prescription Ready', time: '2 hours ago', type: 'success' },
                                { title: 'Appointment Confirmed', time: 'Yesterday', type: 'info' },
                            ].map((notif, i) => (
                                <div key={i} className="flex gap-3 pb-3 border-b border-slate-50 last:border-0 last:pb-0">
                                    <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${notif.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                                        }`}></div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-800">{notif.title}</p>
                                        <p className="text-xs text-slate-400">{notif.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            <BookAppointmentModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                onSuccess={fetchAppointments}
            />
        </div>
    );
};

export default PatientDashboard;
