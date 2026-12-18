
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Card from "../components/Card";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { login } = useAuth();

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await login(email, password);

            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>

            <Card>
                <h2 className="mb-4">Login to TaskBoard</h2>

                <form onSubmit={handleSubmit}>

                    <label>Email</label>

                    <input
                        className="form-control mb-3"
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />

                    <label>Password</label>

                    <input
                        className="form-control mb-3"
                        type="password"
                        required
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />

                    <p className="text-danger">{error}</p>

                    <button className="btn btn-primary w-100">
                        Login
                    </button>

                </form>
            </Card>

        </div>
    );
}

export default LoginPage;
