// protectedRoute.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


// To restrict access to Home Page if any unauthorised access happens.
// Simply to protetct the home page.
function ProtectedRoute({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
    // You can add token validation logic here if needed
  }, [navigate]);

  return <>{children}</>;
}

export default ProtectedRoute;