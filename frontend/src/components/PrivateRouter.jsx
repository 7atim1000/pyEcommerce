import { Navigate, Outlet } from "react-router-dom" ;

const isAthenticated = () => !! localStorage.getItem("access_token");

export default function PrivateRouter({redirectTo = "/login"}) {
    return isAthenticated() ? <Outlet /> : <Navigate to={redirectTo} replace /> 
}
