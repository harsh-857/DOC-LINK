import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children, isLanding = false }) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className={`flex-grow ${isLanding ? '' : 'pt-20'}`}>
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
