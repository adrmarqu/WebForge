import { RouterProvider } from "react-router-dom";
import { Toaster } from "sonner";
import { router } from './router/router.tsx';

import './App.scss';

function App()
{
    return (
        <>
            <Toaster position="bottom-right" richColors />
            <RouterProvider router={router} />
        </>
    );
}

export default App