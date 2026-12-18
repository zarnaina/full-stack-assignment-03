
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
            <Link className="navbar-brand" to="/">
                TaskBoard
            </Link>

            <div className="navbar-nav ms-auto">
                <NavLink className="nav-link" to="/">
                    Tasks
                </NavLink>

                {user ? (
                    <>
                        <NavLink className="nav-link" to="/add">
                            Add Task
                        </NavLink>

                        <button
                            className="btn btn-outline-light ms-2"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <NavLink className="nav-link" to="/login">
                        Login
                    </NavLink>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
