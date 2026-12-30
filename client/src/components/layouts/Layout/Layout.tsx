import { Outlet } from "react-router-dom";
import RouteTracker from "../../../router/RouteTracker";
import Footer from "../Footer/Footer";
import './Layout.scss';

function Layout()
{
    return (
    <div className="app">
        <RouteTracker />
        <Outlet />
        <Footer />
    </div>
    );
}

export default Layout;