import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { isContinuePath } from "./routes";
import { useNavigationStore } from "../store/useNavigationStore";

function RouteTracker(): React.ReactNode
{
    const location = useLocation();
    const setLastValidRoute = useNavigationStore((state) => state.setLastValidRoute);

    useEffect(() =>
    {
        const currentPath = location.pathname;
        
        if (isContinuePath(currentPath))
            setLastValidRoute(currentPath);

    }, [location.pathname, setLastValidRoute]);

    return null;
}

export default RouteTracker;