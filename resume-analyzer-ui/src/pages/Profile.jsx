import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getCurrentUser, updateUser } from "../api/userApi";

const Profile = () => {

    const [user, setUser] = useState({
        id: "",
        name: "",
        email: ""
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

     const loadUser = async () => {

    try {

        const data = await getCurrentUser();

        console.log("User Data:", data);

        setUser(data);

    } catch (error) {

        console.log("ERROR:", error);
        console.log("STATUS:", error.response?.status);
        console.log("DATA:", error.response?.data);

    } finally {

        setLoading(false);

    }

};

        loadUser();

    }, []);

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };

    const handleSave = async () => {

    try {

        const updatedUser = await updateUser(user);

        setUser(updatedUser);

        alert("Profile updated successfully!");

    } catch (error) {

        console.error(error);

        alert(error.response?.data || "Failed to update profile.");

    }

};

    if (loading) {
        return (
            <DashboardLayout>
                <h2>Loading...</h2>
            </DashboardLayout>
        );
    }

    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-8">
                My Profile
            </h1>

            <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl">

                <div className="flex justify-center mb-6">

                    <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold">

                        {user.name.charAt(0).toUpperCase()}

                    </div>

                </div>

                <div className="space-y-5">

                    <div>

                        <label className="font-semibold">
                            Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={user.name}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />

                    </div>

                    <div>

                        <label className="font-semibold">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={user.email}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />

                    </div>

                    <div>

                        <label className="font-semibold">
                            User ID
                        </label>

                        <input
    value={user.id}
    readOnly
    className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
/>

                    </div>

                    <button
                        onClick={handleSave}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                    >
                        Save Changes
                    </button>

                </div>

            </div>

        </DashboardLayout>

    );

};

export default Profile;