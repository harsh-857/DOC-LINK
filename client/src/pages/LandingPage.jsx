import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Video, Users, Clock, Shield, Star, CheckCircle, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const LandingPage = () => {
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const stagger = {
        visible: { transition: { staggerChildren: 0.1 } }
    };

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-slate-50 to-blue-50 pt-16 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={stagger}
                        >
                            <motion.div variants={fadeIn} className="inline-block px-4 py-1.5 bg-white border border-slate-200 rounded-full text-primary font-semibold text-sm mb-6 shadow-sm">
                                🏥 Transformation in Rural Healthcare
                            </motion.div>
                            <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                                Expert Healthcare <br />
                                <span className="text-primary">Without Boundaries</span>
                            </motion.h1>
                            <motion.p variants={fadeIn} className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
                                Connect with top specialists from the comfort of your home.
                                Secure video consultations, digital prescriptions, and 24/7 support for Nabha and beyond.
                            </motion.p>
                            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                                <Link to="/register">
                                    <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-primary/20">
                                        Book Consultation
                                    </Button>
                                </Link>
                                <a href="#features">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                        How it Works
                                    </Button>
                                </a>
                            </motion.div>

                            <motion.div variants={fadeIn} className="mt-12 flex items-center space-x-6 text-sm font-medium text-slate-500">
                                <div className="flex items-center">
                                    <CheckCircle className="text-secondary mr-2 h-5 w-5" />
                                    Verified Doctors
                                </div>
                                <div className="flex items-center">
                                    <CheckCircle className="text-primary mr-2 h-5 w-5" />
                                    Secure & Private
                                </div>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                                    alt="Doctor Consultation"
                                    className="w-full h-auto object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 flex items-center gap-4">
                                        <div className="bg-green-100 p-3 rounded-full">
                                            <Video className="text-green-600 w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Live Now</p>
                                            <p className="font-bold text-slate-800">50+ Doctors Online</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating decorative cards */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden md:block"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="bg-blue-100 p-2 rounded-lg">
                                        <Activity className="text-blue-600 w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Heart Rate</p>
                                        <p className="text-xs text-slate-500">72 bpm</p>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <div className="bg-white py-10 border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: 'Active Patients', value: '10k+' },
                            { label: 'Online Specialists', value: '50+' },
                            { label: 'Successful Consults', value: '25k+' },
                            { label: 'Patient Satisfaction', value: '98%' },
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <h3 className="text-3xl lg:text-4xl font-bold text-primary mb-1">{stat.value}</h3>
                                <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Features / Why Choose Us */}
            <section id="features" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose NabhaHealth?</h2>
                        <p className="text-lg text-slate-600">We bridge the gap between rural communities and top-tier medical expertise through technology.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: Video, title: 'HD Video Consultations', desc: 'Seamless, high-quality video calls that feel like an in-person visit.' },
                            { icon: Clock, title: '24/7 Availability', desc: 'Access medical care whenever you need it, day or night.' },
                            { icon: Shield, title: 'Secure & Private', desc: 'Your health data is encrypted and protected with enterprise-grade security.' },
                            { icon: Users, title: 'Specialist Network', desc: 'Connect with cardiologists, dermatologists, and pediatricians directly.' },
                            { icon: Activity, title: 'Digital Health Records', desc: 'Keep track of prescriptions and reports in one unified dashboard.' },
                            { icon: Star, title: 'Top Rated Care', desc: 'Consistently rated 5-stars by our community for compassion and quality.' },
                        ].map((feature, i) => (
                            <Card key={i} className="p-8 hover:border-primary/50 transition-colors" hover>
                                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-primary">
                                    <feature.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/medical-icons.png')]"></div>
                <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to prioritize your health?</h2>
                    <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">Join thousands of patients who trust NabhaHealth for their medical needs. Register today and get your first consultation free.</p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/register">
                            <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 shadow-none">
                                Create Free Account
                            </Button>
                        </Link>
                        <Link to="/contact">
                            <Button variant="outline" size="lg" className="border-slate-600 text-slate-300 hover:text-white hover:border-white hover:bg-transparent">
                                Contact Support
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
