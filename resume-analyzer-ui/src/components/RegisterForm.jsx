import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api/authApi";

const RegisterForm = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await registerUser(form);

            alert("Registration Successful!");

            navigate("/login");

        } catch (error) {

            console.error(error);

            alert("Registration Failed");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

            <h2 className="text-3xl font-bold text-center mb-6">
                Create Account
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                >
                    {loading ? "Creating Account..." : "Register"}
                </button>

            </form>

            <p className="mt-6 text-center">

                Already have an account?

                <Link
                    to="/login"
                    className="text-blue-600 font-semibold ml-2"
                >
                    Login
                </Link>

            </p>

        </div>

    );

};

export default RegisterForm;