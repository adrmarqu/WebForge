import { Outlet } from "react-router-dom";
import Header from "../../components/layouts/Header/Header";
import { PATH } from "../../router/routes";
import { useAuthStore } from "../../store/useAuthStore";

function DashboardLayout()
{
    const login = useAuthStore(state => state.user);
    const logout = useAuthStore(state => state.logout);

    return (
    <>
        <Header
            link={PATH.PREVIEW} linkLabel="Preview"
            src="/favicon.png" alt="Favicon"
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
        <main><Outlet/></main>
    </>
    );
}

export default DashboardLayout;