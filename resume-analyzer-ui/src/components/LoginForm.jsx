import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

const LoginForm = () => {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            const response = await loginUser(formData);

            login(response);

            navigate("/dashboard");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Invalid Email or Password"
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <form
            onSubmit={handleSubmit}
            className="w-full max-w-md bg-white rounded-2xl shadow-xl p-10"
        >

            <h2 className="text-3xl font-bold mb-2">
                Welcome Back 👋
            </h2>

            <p className="text-gray-500 mb-6">
                Login to your account
            </p>

            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
                    {error}
                </div>
            )}

            <div className="mb-4">

                <label className="block mb-2">
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full border rounded-lg px-4 py-3"
                    required
                />

            </div>

            <div className="mb-5">

                <label className="block mb-2">
                    Password
                </label>

                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full border rounded-lg px-4 py-3"
                    required
                />

            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
                {loading ? "Logging in..." : "Login"}
            </button>

            <p className="text-center mt-6">

                Don't have an account?

                <Link
                    to="/register"
                    className="text-blue-600 ml-2 font-semibold"
                >
                    Register
                </Link>

            </p>

        </form>
    );
};

export default LoginForm;