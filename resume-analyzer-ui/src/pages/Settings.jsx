import DashboardLayout from "../layouts/DashboardLayout";
import { LogOut, Trash2, Shield } from "lucide-react";
import { deleteAccount } from "../api/settingsApi";

const Settings = () => {
const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";

};

    const handleDelete = async () => {

    const confirmDelete = window.confirm(
        "Are you sure you want to permanently delete your account?"
    );

    if (!confirmDelete) return;

    try {

        await deleteAccount();

        localStorage.removeItem("token");

        alert("Account deleted successfully.");

        window.location.href = "/login";

    } catch (error) {

        console.error(error);

        alert("Failed to delete account.");

    }

};

    return (
        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-8">
                Settings
            </h1>

            <div className="space-y-6 max-w-3xl">

                {/* Security */}

                <div className="bg-white rounded-xl shadow p-6">

                    <div className="flex items-center gap-3 mb-4">

                        <Shield className="text-blue-600" />

                        <h2 className="text-xl font-semibold">
                            Security
                        </h2>

                    </div>

                    <p className="text-gray-500 mb-5">
                        Manage your account security.
                    </p>

                    <button
    disabled
    className="bg-gray-400 text-white px-6 py-3 rounded-lg cursor-not-allowed"
>
    Coming Soon
</button>

                </div>

                {/* Logout */}

                <div className="bg-white rounded-xl shadow p-6">

                    <div className="flex items-center gap-3 mb-4">

                        <LogOut className="text-orange-600" />

                        <h2 className="text-xl font-semibold">
                            Logout
                        </h2>

                    </div>

                    <button
                        onClick={handleLogout}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
                    >
                        Logout
                    </button>

                </div>

                {/* Danger Zone */}

                <div className="bg-white rounded-xl shadow p-6 border border-red-300">

                    <div className="flex items-center gap-3 mb-4">

                        <Trash2 className="text-red-600" />

                        <h2 className="text-xl font-semibold text-red-600">
                            Danger Zone
                        </h2>

                    </div>

                    <p className="text-gray-500 mb-5">
                        Permanently delete your account.
                    </p>

                    <button
                        onClick={handleDelete}
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg"
                    >
                        Delete Account
                    </button>

                </div>

            </div>

        </DashboardLayout>
    );
};

export default Settings;