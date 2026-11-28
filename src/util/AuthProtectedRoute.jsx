import { Navigate, Outlet } from "react-router-dom";
import { useLocalStorage } from "react-use";

function AuthProtectedRoute() {
  const [token, setToken] = useLocalStorage("token", "")
  // console.log('x11');
  // console.log(token);
  // console.log(token != '');
  
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}

export default AuthProtectedRoute;