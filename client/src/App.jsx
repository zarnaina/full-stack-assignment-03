
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import TaskList from "./components/TaskList";

import LoginPage from "./pages/LoginPage";
import AddTaskPage from "./pages/AddTaskPage";

import { useAuth } from "./context/AuthContext";

function ProtectedRoute({ children }) {
    const { token } = useAuth();

    if (!token || token.expiresAt < Date.now()) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<TaskList />} />

                <Route path="/login" element={<LoginPage />} />

                <Route
                    path="/add"
                    element={
                        <ProtectedRoute>
                            <AddTaskPage />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
