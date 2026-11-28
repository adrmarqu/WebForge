import { Outlet } from "react-router-dom";
import HeaderDash from "../../headers/Dashboard/Header";
import DashboardNav from "../../../../views/Dashboard/DashboardNav.tsx";

import './Dashboard.scss'

const DashboardLayout = () =>
{
    return (
    <>
        <HeaderDash/>
        <div id="dashboard-container">
            <DashboardNav/>
            <main id="dashboard" className="scroll">
                <Outlet />
            </main>
        </div>
    </>
    );
};

export default DashboardLayout;
