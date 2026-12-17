import { User, Mail, LogOut, ShieldCheck } from "lucide-react";
import { logoutUser } from "../services/authService";

interface Props {
    user: {
        id: string;
        name: string;
        email: string;
    };
    onLogout: () => void;
}

function Profile({ user, onLogout }: Props) {

    function handleLogout() {
        logoutUser();
        onLogout();
    }

    return (
        <div className="auth-box">

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "20px"
                }}
            >
                <ShieldCheck size={35} color="#00e5a0" />

                <h2>My Profile</h2>
            </div>

            <p className="subtitle">
                Welcome to WizardIQ, {user.name}!
            </p>

            <div className="input-group">

                <label>Full Name</label>

                <div className="input-field">

                    <User size={20} />

                    <input
                        type="text"
                        value={user.name}
                        aria-label="Full Name"
                        readOnly
                    />

                </div>

            </div>

            <div className="input-group">

                <label>Email Address</label>

                <div className="input-field">

                    <Mail size={20} />

                    <input
                        type="email"
                        value={user.email}
                        aria-label="Email Address"
                        readOnly
                    />

                </div>

            </div>

            <div className="input-group">

                <label>User ID</label>

                <div className="input-field">

                    <ShieldCheck size={20} />

                    <input
                        type="text"
                        value={user.id}
                        aria-label="User ID"
                        readOnly
                    />

                </div>

            </div>

            <p
                style={{
                    color: "#00e5a0",
                    marginBottom: "20px"
                }}
            >
                ● Successfully authenticated
            </p>

            <button
                type="button"
                className="auth-button"
                onClick={handleLogout}
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px"
                }}
            >

                <LogOut size={20} />

                Logout

            </button>

        </div>
    );
}

export default Profile;