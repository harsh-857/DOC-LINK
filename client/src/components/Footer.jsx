import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import Button from './ui/Button';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div>
                        <Link to="/" className="flex items-center space-x-2 mb-6">
                            <div className="bg-primary p-2 rounded-lg">
                                <Heart className="h-6 w-6 text-white" fill="currentColor" />
                            </div>
                            <span className="text-2xl font-bold text-white">
                                Nabha<span className="text-secondary">Health</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            Providing world-class telemedicine services to rural communities.
                            Connecting patients with top specialists for quality healthcare from the comfort of home.
                        </p>
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors text-white"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {['About Us', 'Our Doctors', 'Services', 'Book Appointment', 'Privacy Policy'].map((item) => (
                                <li key={item}>
                                    <Link to="#" className="hover:text-primary transition-colors flex items-center">
                                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
                        <ul className="space-y-3">
                            {['General Consultation', 'Cardiology', 'Neurology', 'Pediatrics', 'Dermatology'].map((item) => (
                                <li key={item}>
                                    <Link to="#" className="hover:text-primary transition-colors flex items-center">
                                        <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 text-primary mt-1 mr-3 flex-shrink-0" />
                                <span>123 Wellness Street, Nabha,<br />Punjab, India 147201</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                                <span>+91 123 456 7890</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                                <span>support@nabhahealth.com</span>
                            </li>
                        </ul>
                        <div className="mt-6">
                            <Button variant="outline" size="sm" className="w-full border-slate-700 text-slate-300 hover:border-primary hover:bg-primary hover:text-white">
                                Subscribe to Newsletter
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Nabha Telemedicine. All rights reserved.</p>
                    <div className="mt-4 md:mt-0 space-x-6">
                        <Link to="#" className="hover:text-white">Terms of Service</Link>
                        <Link to="#" className="hover:text-white">Privacy Policy</Link>
                        <Link to="#" className="hover:text-white">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
