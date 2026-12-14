import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthService } from "../Services/AuthService";

const LoginComponent = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    function handleLogin(e: React.FormEvent<HTMLFormElement>) {

        e.preventDefault();

        setError("");
        setLoading(true);

        AuthService.login({
            username,
            password
        })
        .then((response) => {

            const data = response.data;

            // Store JWT
            sessionStorage.setItem("token", data.token);

            // Store username
            sessionStorage.setItem("username", data.username);

            // Navigate to employee listing
            navigate("/employees/all");

        })
        .catch((error) => {

            console.error("Login failed:", error);

            if (error.response?.status === 401) {
                setError("Invalid username or password");
            } else {
                setError(
                    error.response?.data?.message ||
                    "Unable to login. Please try again."
                );
            }

        })
        .finally(() => {
            setLoading(false);
        });
    }

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-body p-4">

                            <h2 className="text-center mb-4">
                                Login
                            </h2>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleLogin}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Username
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter username"
                                        value={username}
                                        onChange={(e) =>
                                            setUsername(e.target.value)
                                        }
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >
                                    {loading ? "Logging in..." : "Login"}
                                </button>

                            </form>

                            <div className="text-center mt-3">

                                Don't have an account?

                                {" "}

                                <Link to="/register">
                                    Register here
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default LoginComponent;