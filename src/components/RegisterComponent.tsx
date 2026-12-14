import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthService } from "../Services/AuthService";

const RegisterComponent = () => {

    const [formData, setFormData] = useState({
        username: "",
        firstname: "",
        lastname: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    function handleRegister(e: React.FormEvent<HTMLFormElement>) {

        e.preventDefault();

        setError("");
        setMessage("");
        setLoading(true);

        AuthService.register(formData)

            .then((response) => {

                setMessage(
                    response.data || "Registration successful!"
                );

                setTimeout(() => {
                    navigate("/login");
                }, 1000);

            })

            .catch((error) => {

                console.error("Registration failed:", error);

                setError(
                    error.response?.data?.message ||
                    error.response?.data ||
                    "Registration failed. Please try again."
                );

            })

            .finally(() => {
                setLoading(false);
            });
    }

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow">

                        <div className="card-body p-4">

                            <h2 className="text-center mb-4">
                                Create Account
                            </h2>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            {message && (
                                <div className="alert alert-success">
                                    {message}
                                </div>
                            )}

                            <form onSubmit={handleRegister}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Username
                                    </label>

                                    <input
                                        type="text"
                                        name="username"
                                        className="form-control"
                                        value={formData.username}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        First Name
                                    </label>

                                    <input
                                        type="text"
                                        name="firstname"
                                        className="form-control"
                                        value={formData.firstname}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Last Name
                                    </label>

                                    <input
                                        type="text"
                                        name="lastname"
                                        className="form-control"
                                        value={formData.lastname}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        value={formData.password}
                                        onChange={handleChange}
                                        minLength={8}
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                    disabled={loading}
                                >
                                    {loading ? "Registering..." : "Register"}
                                </button>

                            </form>

                            <div className="text-center mt-3">

                                Already have an account?

                                {" "}

                                <Link to="/login">
                                    Login here
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default RegisterComponent;