import { useState } from 'react';
import { User, Mail, Shield, Camera } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Profile = () => {
    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Account Settings</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Card */}
                <Card className="md:col-span-2 p-8">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                        <div className="relative group cursor-pointer">
                            <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center text-5xl font-bold text-primary border-4 border-slate-50">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <div className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg border border-slate-100 group-hover:scale-110 transition-transform">
                                <Camera size={18} className="text-slate-500" />
                            </div>
                        </div>

                        <div className="flex-1 space-y-6 w-full text-center md:text-left">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">{user?.name}</h2>
                                <p className="text-slate-500 capitalize">{user?.role} Account</p>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                <div className="p-4 bg-slate-50 rounded-xl flex items-center gap-4">
                                    <div className="p-2 bg-white rounded-lg shadow-sm">
                                        <Mail size={20} className="text-primary" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Email Address</p>
                                        <p className="font-semibold text-slate-900">{user?.email}</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl flex items-center gap-4">
                                    <div className="p-2 bg-white rounded-lg shadow-sm">
                                        <Shield size={20} className="text-secondary" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Account Status</p>
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                            <p className="font-semibold text-slate-900">Active & Verified</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex flex-col sm:flex-row gap-4">
                                <Button>Edit Profile</Button>
                                <Button variant="outline" className="border-slate-200">Change Password</Button>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Sidebar */}
                <div className="space-y-6">
                    <Card className="p-6">
                        <h3 className="font-bold text-slate-900 mb-4">Privacy & Security</h3>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                                Two-Factor Authentication
                            </li>
                            <li className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                                Login History
                            </li>
                            <li className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                                Data Permissions
                            </li>
                        </ul>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Profile;
