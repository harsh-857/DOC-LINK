import { useState } from 'react';
import api from '../services/api';

const PrescriptionModal = ({ appointmentId, onClose }) => {
    const [prescription, setPrescription] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!prescription.trim()) return;
        setLoading(true);
        try {
            await api.put('/appointments/prescription', {
                appointmentId,
                prescription
            });
            alert('Prescription Saved!');
            onClose();
        } catch (error) {
            console.error(error);
            alert('Failed to save prescription');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-96 shadow-xl">
                <h2 className="text-xl font-bold mb-4">Write Prescription</h2>
                <textarea
                    className="w-full h-32 p-2 border rounded mb-4"
                    placeholder="Enter prescription details..."
                    value={prescription}
                    onChange={(e) => setPrescription(e.target.value)}
                />
                <div className="flex justify-end space-x-2">
                    <button
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        {loading ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PrescriptionModal;
