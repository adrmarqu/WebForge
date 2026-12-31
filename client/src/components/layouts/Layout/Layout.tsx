import { Outlet } from "react-router-dom";
import RouteTracker from "../../../router/RouteTracker";
import './Layout.scss';

function Layout()
{
    return (
    <div className="app">
        <RouteTracker />
        <Outlet />
    </div>
    );
}

export default Layout;