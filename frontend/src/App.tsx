import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

import "./styles/auth.css";

interface User {
    id: string;
    name: string;
    email: string;
}

function App() {

    const [isLogin, setIsLogin] = useState(false);

    const [user, setUser] = useState<User | null>(null);

    function handleLogin(userData: User) {
        setUser(userData);
    }

    function handleLogout() {
        setUser(null);
        setIsLogin(true);
    }

    return (
        <div className="auth-container">

            <div className="auth-left">

                <img
                    src="/wizardiq.png"
                    alt="WizardIQ"
                    className="logo"
                />

                <div className="tagline">
                    LOCATION INTELLIGENCE PLATFORM
                </div>

                <h1>
                    Find your next
                    <br />
                    <span>opportunity.</span>
                </h1>

                <p>
                    Discover the right business,
                    at the right location,
                    within your budget.
                </p>

            </div>

            <div className="auth-right">

                {user ? (

                    <Profile
                        user={user}
                        onLogout={handleLogout}
                    />

                ) : isLogin ? (

                    <Login
                        onSwitch={() => setIsLogin(false)}
                        onLogin={handleLogin}
                    />

                ) : (

                    <Register
                        onSwitch={() => setIsLogin(true)}
                    />

                )}

            </div>

        </div>
    );
}

export default App;