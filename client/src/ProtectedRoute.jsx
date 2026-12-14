import { useContext } from "react";
import { Navigate,Outlet } from "react-router-dom";
import { AppState } from "./AppState";

function ProtectedRoute(){
    const {user,loading}=useContext(AppState);
    if(loading){
        return <p>Checking authentication</p>
    }
    if(!user){
        return <Navigate to="/login"
        replace/>
    }
    return <Outlet/>
}
export default ProtectedRoute