import { Outlet, Navigate } from "react-router-dom";
import { useStateContext } from "../contexts/ContextProvider";

export default function GuestLayout() {

    const { user, token } = useStateContext();

    if(token){
        // Redirect to dashboard or another authenticated page
        return <Navigate to="/dashboard" />;
    }

    return(
        <div id="guestLayout">
            <Outlet/>
        </div>
    )
}