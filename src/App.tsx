import { BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Contexts
import AuthProvider from "./context/AuthProvider";

// Routes
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <AuthProvider>
      <Router>
        {/* Global Toast Notifications (Success/Error alerts) */}
        <ToastContainer position="top-right" autoClose={3000} />

        {/* Main Routing Logic */}
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
