import { createBrowserRouter, Navigate } from "react-router-dom";
import { PATH, RELATIVE, MASTER, DASHBOARD } from "./routes";

// Layout
import Layout from "../components/layouts/Layout/Layout.tsx";

// Pages
import DashboardLayout from "../views/Dashboard/DashboardLayout.tsx";

// Error
import ErrorView from "../views/Error/ErrorView.tsx";

export const router =  createBrowserRouter(
[{
    element: <Layout />,
    children:
    [
        /* Home */
        { path: PATH.HOME, element: <ErrorView /> },
        { path: '/home', element: <Navigate to={PATH.HOME} replace /> },
        /* Login  */
        { path: PATH.LOGIN, element: <ErrorView /> },
        /* Preview */
        { path: PATH.PREVIEW, element: <ErrorView /> },
        /* Editor */ 
        { path: PATH.EDITOR, element: <ErrorView /> },
        /* Download */
        { path: PATH.DOWNLOAD, element: <ErrorView /> },
        /* Dashboard */
        {
            path: DASHBOARD,
            element: <DashboardLayout />,
            children:
            [
                // Redirection /dashboard/welcome
                { index: true, element: <Navigate to={PATH.PANEL.WELCOME} replace/> },

                { path: RELATIVE.WELCOME, element: <ErrorView /> },
                { path: RELATIVE.UPDATE, element: <ErrorView /> },
                { path: RELATIVE.STAT, element: <ErrorView /> },

                { path: RELATIVE.CONFIG, element: <ErrorView /> },
                { path: RELATIVE.WEBSITE, element: <ErrorView /> },
                { path: RELATIVE.LANG, element: <ErrorView /> },

                { path: RELATIVE.TYPO, element: <ErrorView /> },
                { path: RELATIVE.COLOR, element: <ErrorView /> },
                { path: RELATIVE.PRESET, element: <ErrorView /> },

                { path: RELATIVE.PAGE, element: <ErrorView /> },
                { path: RELATIVE.LAYOUT, element: <ErrorView /> },
                { path: RELATIVE.COMPONENT, element: <ErrorView /> },
                { path: RELATIVE.FORM, element: <ErrorView /> },

                { path: RELATIVE.MEDIA, element: <ErrorView /> },
                { path: RELATIVE.UPLOAD_IMAGE, element: <ErrorView /> },
                { path: RELATIVE.ICON, element: <ErrorView /> },
                { path: RELATIVE.UPLOAD_ICON, element: <ErrorView /> },

                { path: RELATIVE.END, element: <ErrorView /> },
                { path: RELATIVE.EXPORT, element: <ErrorView /> },
                { path: RELATIVE.IMPORT, element: <ErrorView /> },
                { path: RELATIVE.UPLOAD, element: <ErrorView /> },
                { path: RELATIVE.RESET, element: <ErrorView /> },

                {
                    path: MASTER,
                    children:
                    [
                        // Redirection /dashboard/admin/profile
                        {
                            index: true,
                            element:
                            <Navigate to={PATH.PANEL.ADMIN.PROFILE} replace /> 
                        },

                        { path: RELATIVE.ADMIN.PROFILE, element: <ErrorView /> },
                        { path: RELATIVE.ADMIN.TPL, element: <ErrorView /> },
                        { path: RELATIVE.ADMIN.PAGE, element: <ErrorView /> },
                        { path: RELATIVE.ADMIN.LAYOUT, element: <ErrorView /> },
                        { path: RELATIVE.ADMIN.COMPONENT, element: <ErrorView /> },
                        { path: RELATIVE.ADMIN.FORM, element: <ErrorView /> },
                        { path: RELATIVE.ADMIN.MEDIA, element: <ErrorView /> },
                        { path: RELATIVE.ADMIN.ICON, element: <ErrorView /> },
                        { path: RELATIVE.ADMIN.COLOR, element: <ErrorView /> },
                        { path: RELATIVE.ADMIN.TYPO, element: <ErrorView /> },

                        // Redirection not found
                        {
                            path: '*',
                            element: 
                            <Navigate to={PATH.PANEL.ADMIN.PROFILE} replace /> 
                        },
                    ]
                },
                // Redirection not found
                { path: '*', element: <Navigate to={PATH.PANEL.WELCOME} replace /> },
            ]
        },
        /* Error 404 */
        { path: '*', element: <ErrorView /> }
    ]
}]);