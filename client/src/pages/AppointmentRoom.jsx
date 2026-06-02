import { useParams } from 'react-router-dom';
import VideoChat from '../components/VideoChat';

const AppointmentRoom = () => {
    const { appointmentId } = useParams();
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) return <div className="text-center mt-10">Please login to join the call</div>;

    return (
        <VideoChat
            roomId={appointmentId}
            userRole={user.role}
            userName={user.name}
        />
    );
};

export default AppointmentRoom;
