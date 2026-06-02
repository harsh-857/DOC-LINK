import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Calendar, Users, Clock, Video, CheckCircle, XCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const DoctorDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [stats, setStats] = useState({ today: 0, total: 0, pending: 0 });
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const { data } = await api.get('/appointments/doctor-appointments');
                setAppointments(data);

                // Calculate mock stats based on data
                const today = new Date().toDateString();
                const todaysApts = data.filter(a => new Date(a.date).toDateString() === today).length;
                setStats({
                    today: todaysApts,
                    total: data.length,
                    pending: data.filter(a => a.status === 'scheduled').length
                });
            } catch (err) {
                console.error(err);
            }
        };

        fetchDashboardData();
    }, []);

    const joinRoom = (appointmentId) => {
        navigate(`/room/${appointmentId}`);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Dr. {user?.name.split(' ')[0]}'s Dashboard 👨‍⚕️</h1>
                <p className="text-slate-500">Overview of your schedule and patient list.</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="p-6 flex items-center justify-between border-b-4 border-b-primary">
                    <div>
                        <p className="text-slate-500 font-medium text-sm uppercase">Appointments Today</p>
                        <h3 className="text-3xl font-bold text-slate-900">{stats.today}</h3>
                    </div>
                    <div className="bg-primary/10 p-3 rounded-xl text-primary">
                        <Calendar size={28} />
                    </div>
                </Card>
                <Card className="p-6 flex items-center justify-between border-b-4 border-b-secondary">
                    <div>
                        <p className="text-slate-500 font-medium text-sm uppercase">Total Patients</p>
                        <h3 className="text-3xl font-bold text-slate-900">{stats.total}</h3>
                    </div>
                    <div className="bg-secondary/10 p-3 rounded-xl text-secondary">
                        <Users size={28} />
                    </div>
                </Card>
                <Card className="p-6 flex items-center justify-between border-b-4 border-b-accent">
                    <div>
                        <p className="text-slate-500 font-medium text-sm uppercase">Pending Visits</p>
                        <h3 className="text-3xl font-bold text-slate-900">{stats.pending}</h3>
                    </div>
                    <div className="bg-accent/10 p-3 rounded-xl text-accent">
                        <Clock size={28} />
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upcoming Appointments List */}
                <div className="lg:col-span-2">
                    <Card className="min-h-[500px]">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-900">Upcoming Schedule</h2>
                            <Button variant="outline" size="sm" onClick={() => alert('Full calendar view coming soon!')}>View Calendar</Button>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {appointments.length === 0 ? (
                                <div className="p-8 text-center text-slate-500">
                                    <Clock size={40} className="mx-auto mb-3 opacity-20" />
                                    No appointments scheduled.
                                </div>
                            ) : (
                                appointments.map((apt) => (
                                    <div key={apt._id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-lg">
                                                {apt.patient?.name?.charAt(0) || 'P'}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900">{apt.patient?.name || 'Unknown Patient'}</h4>
                                                <div className="flex items-center text-sm text-slate-500 mt-1">
                                                    <Calendar size={14} className="mr-1" />
                                                    {new Date(apt.date).toLocaleDateString()}
                                                    <span className="mx-2">•</span>
                                                    <Clock size={14} className="mr-1" />
                                                    {apt.time || '10:00 AM'}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 w-full sm:w-auto">
                                            {apt.status === 'scheduled' ? (
                                                <Button size="sm" onClick={() => joinRoom(apt._id)}>
                                                    <Video size={16} className="mr-2" />
                                                    Start Consult
                                                </Button>
                                            ) : (
                                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase">
                                                    Completed
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>
                </div>

                {/* Recent Activity / Notes */}
                <div className="space-y-6">
                    <Card className="p-6">
                        <h3 className="font-bold text-slate-900 mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <Button variant="outline" className="w-full justify-start" onClick={() => alert('Patient Directory feature coming soon!')}>
                                <Users size={18} className="mr-2" />
                                View Patient Directory
                            </Button>
                            <Button variant="outline" className="w-full justify-start" onClick={() => alert('Availability management coming soon!')}>
                                <Calendar size={18} className="mr-2" />
                                Update Availability
                            </Button>
                        </div>
                    </Card>

                    <Card className="p-6 bg-slate-900 text-white">
                        <h3 className="font-bold mb-2">System Status</h3>
                        <div className="flex items-center text-sm text-green-400 mb-4">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                            Online & Connected
                        </div>
                        <p className="text-slate-400 text-sm">
                            Next scheduled maintenance: Sunday 2:00 AM.
                        </p>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
