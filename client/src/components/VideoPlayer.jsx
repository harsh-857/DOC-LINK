import { useEffect, useRef } from 'react';

const VideoPlayer = ({ stream, isMuted = false, label }) => {
    const videoRef = useRef();

    useEffect(() => {
        if (stream && videoRef.current) {
            videoRef.current.srcObject = stream;
        }
    }, [stream]);

    return (
        <div className="relative">
            <video
                ref={videoRef}
                className="w-full h-full object-cover rounded-lg bg-black"
                playsInline
                autoPlay
                muted={isMuted}
            />
            {label && (
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded">
                    {label}
                </div>
            )}
        </div>
    );
};

export default VideoPlayer;
