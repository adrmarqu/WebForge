import { Outlet } from "react-router-dom";
import Header from "../../components/layouts/Header/Header";
import { PATH } from "../../router/routes";
import { getLogin, useAuthStore } from "../../store/useAuthStore";

import Nav from "./Nav/Nav";
import Footer from "../../components/layouts/Footer/Footer";

function DashboardLayout()
{
    const login = getLogin();
    const logout = useAuthStore(state => state.logout);

    return (
    <>
        <Header
            link={PATH.PREVIEW} linkLabel="Preview"
            src="/favicon.png" alt="Project Icon"
            {...(login && {
                dropLabel: `Hi, ${login}`,
                items:
                [
                    {
                        label: "Profile",
                        type: "link",
                        href: PATH.PANEL.ADMIN.PROFILE
                    },
                    {
                        label: "Logout",
                        type: "btn",
                        onClick: logout
                    }
                ]
            })}/>
        {/* Flex column */}
        <div className="flex h">
            <Nav />
            {/* Scroll, vh - header, 100%, flex column between */}
            <div className="scroll total-height width flex v h-between">
                <main><Outlet/></main>
                <Footer />
            </div>
        </div>
    </>
    );
}

export default DashboardLayout;