import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Peer from 'simple-peer';
import io from 'socket.io-client';
import VideoPlayer from './VideoPlayer';
import ChatBox from './ChatBox';
import PrescriptionModal from './PrescriptionModal';
import Button from './ui/Button';
import { PhoneOff, Mic, MicOff, Video as VideoIcon, VideoOff, MessageSquare, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const socket = io('http://localhost:5000');

const VideoChat = ({ roomId, userRole, userName }) => {
    const navigate = useNavigate();
    const [stream, setStream] = useState(null);
    const [remoteStream, setRemoteStream] = useState(null);
    const [callAccepted, setCallAccepted] = useState(false);
    const [incomingCall, setIncomingCall] = useState(null);
    const [callEnded, setCallEnded] = useState(false);
    const [me, setMe] = useState('');
    const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [showChat, setShowChat] = useState(false);

    const connectionRef = useRef();

    useEffect(() => {
        // Get user media
        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then((currentStream) => {
                setStream(currentStream);
            })
            .catch(err => console.error("Error accessing media devices:", err));

        // Connect socket
        socket.on('connect', () => {
            setMe(socket.id);
            socket.emit('join_room', roomId);
        });

        socket.on('incoming_call', (data) => {
            setIncomingCall({
                isReceivingCall: true,
                from: data.from,
                name: data.name,
                signal: data.signal
            });
        });

        socket.on('call_ended', () => {
            setCallEnded(true);
            if (connectionRef.current) connectionRef.current.destroy();
            navigate('/dashboard');
        });

        return () => {
            socket.off('incoming_call');
            socket.off('call_ended');
        };
    }, [roomId, navigate]);

    const callUser = () => {
        const peer = new Peer({
            initiator: true,
            trickle: false,
            stream: stream
        });

        peer.on('signal', (data) => {
            socket.emit('call_user', {
                room: roomId,
                signalData: data,
                from: me,
                name: userName
            });
        });

        peer.on('stream', (currentRemoteStream) => {
            setRemoteStream(currentRemoteStream);
        });

        socket.on('call_accepted', (signal) => {
            setCallAccepted(true);
            peer.signal(signal);
        });

        connectionRef.current = peer;
    };

    const answerCall = () => {
        setCallAccepted(true);
        const peer = new Peer({
            initiator: false,
            trickle: false,
            stream: stream
        });

        peer.on('signal', (data) => {
            socket.emit('answer_call', { signal: data, to: incomingCall.from });
        });

        peer.on('stream', (currentRemoteStream) => {
            setRemoteStream(currentRemoteStream);
        });

        peer.signal(incomingCall.signal);
        connectionRef.current = peer;
    };

    const leaveCall = () => {
        setCallEnded(true);
        if (connectionRef.current) connectionRef.current.destroy();
        navigate('/dashboard');
    };

    const toggleMute = () => {
        if (stream) {
            stream.getAudioTracks()[0].enabled = !stream.getAudioTracks()[0].enabled;
            setIsMuted(!stream.getAudioTracks()[0].enabled);
        }
    };

    const toggleVideo = () => {
        if (stream) {
            stream.getVideoTracks()[0].enabled = !stream.getVideoTracks()[0].enabled;
            setIsVideoOff(!stream.getVideoTracks()[0].enabled);
        }
    };

    return (
        <div className="flex h-[calc(100vh-80px)] bg-slate-900 overflow-hidden relative">
            {/* Main Video Area */}
            <div className={`flex-1 relative transition-all duration-300 ${showChat ? 'mr-96' : ''}`}>
                <div className="absolute inset-0 p-4 flex gap-4">
                    {/* Remote Video (Full Screen if active) */}
                    <div className="flex-1 rounded-2xl overflow-hidden relative bg-slate-800 shadow-2xl">
                        {callAccepted && !callEnded && remoteStream ? (
                            <VideoPlayer stream={remoteStream} label="Remote" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                                <div className="w-24 h-24 bg-slate-700/50 rounded-full flex items-center justify-center mb-4 animate-pulse">
                                    <VideoOff size={40} />
                                </div>
                                <p className="text-xl font-medium">Waiting for other participant...</p>
                            </div>
                        )}

                        {/* Incoming Call Overlay */}
                        {incomingCall && !callAccepted && (
                            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
                                <div className="bg-white p-8 rounded-2xl shadow-2xl text-center">
                                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 font-bold text-2xl">
                                        {incomingCall.name.charAt(0)}
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{incomingCall.name}</h3>
                                    <p className="text-slate-500 mb-6">is requesting a video consultation</p>
                                    <div className="flex gap-4 justify-center">
                                        <Button onClick={answerCall} className="bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/30">
                                            Accept Call
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Local Video (Floating or Side) */}
                    {stream && (
                        <motion.div
                            drag
                            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                            className="absolute bottom-24 right-8 w-48 h-36 bg-slate-800 rounded-xl overflow-hidden shadow-2xl border-2 border-slate-700 z-40"
                        >
                            <VideoPlayer stream={stream} isMuted={true} label="You" />
                            <div className="absolute bottom-2 left-2 flex gap-1">
                                {isMuted && <div className="p-1 bg-red-500 rounded-full"><MicOff size={12} className="text-white" /></div>}
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Floating Controls Bar */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 px-6 py-3 bg-slate-800/90 backdrop-blur-md rounded-full shadow-2xl border border-slate-700 z-50">
                    <button
                        onClick={toggleMute}
                        className={`p-4 rounded-full transition-all ${isMuted ? 'bg-red-500 text-white' : 'bg-slate-700 text-white hover:bg-slate-600'}`}
                    >
                        {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
                    </button>

                    <button
                        onClick={toggleVideo}
                        className={`p-4 rounded-full transition-all ${isVideoOff ? 'bg-red-500 text-white' : 'bg-slate-700 text-white hover:bg-slate-600'}`}
                    >
                        {isVideoOff ? <VideoOff size={20} /> : <VideoIcon size={20} />}
                    </button>

                    {!callAccepted && !incomingCall && (
                        <Button
                            onClick={callUser}
                            className="bg-green-500 hover:bg-green-600 px-8 rounded-full shadow-lg shadow-green-500/20"
                        >
                            Start Consultation
                        </Button>
                    )}

                    <button
                        onClick={leaveCall}
                        className="p-4 rounded-full bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/30 transition-all"
                    >
                        <PhoneOff size={20} />
                    </button>

                    <div className="w-px h-8 bg-slate-600 mx-2"></div>

                    <button
                        onClick={() => setShowChat(!showChat)}
                        className={`p-4 rounded-full transition-all ${showChat ? 'bg-blue-500 text-white' : 'bg-slate-700 text-white hover:bg-slate-600'}`}
                    >
                        <MessageSquare size={20} />
                    </button>

                    {userRole === 'doctor' && (
                        <button
                            onClick={() => setShowPrescriptionModal(true)}
                            className="p-4 rounded-full bg-slate-700 text-white hover:bg-slate-600 transition-all"
                            title="Write Prescription"
                        >
                            <FileText size={20} />
                        </button>
                    )}
                </div>
            </div>

            {/* Chat Sidebar */}
            <AnimatePresence>
                {showChat && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        className="absolute right-0 top-0 bottom-0 w-96 bg-white shadow-2xl z-40 border-l border-slate-200"
                    >
                        <ChatBox socket={socket} roomId={roomId} userName={userName} onClose={() => setShowChat(false)} />
                    </motion.div>
                )}
            </AnimatePresence>

            {showPrescriptionModal && (
                <PrescriptionModal
                    appointmentId={roomId}
                    onClose={() => setShowPrescriptionModal(false)}
                />
            )}
        </div>
    );
};

export default VideoChat;
