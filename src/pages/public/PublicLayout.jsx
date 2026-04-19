import Navbar from "../../components/Navbar.jsx";
import { Outlet } from "react-router-dom";
import Footer from "../../components/Footer.jsx";

function PublicLayout() {
    return(
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="grow">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default PublicLayout;