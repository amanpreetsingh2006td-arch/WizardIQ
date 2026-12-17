import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { loginUser, getProfile } from "../services/authService";
import axios from "axios";

interface Props {
    onSwitch: () => void;
    onLogin?: (user: {
        id: string;
        name: string;
        email: string;
    }) => void;
}

function Login({ onSwitch, onLogin }: Props) {

    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(
        e: FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);

        const email = String(formData.get("email")).trim();
        const password = String(formData.get("password"));

        try {
            setLoading(true);
            setMessage("Signing in...");

            await loginUser(email, password);

            const user = await getProfile();

            setMessage("Login successful!");

            form.reset();
            setShowPassword(false);

            onLogin?.(user);

        } catch (error) {

            if (axios.isAxiosError(error)) {

                if (error.response?.status === 401) {
                    setMessage("Invalid email or password.");
                }
                else if (error.response?.status === 422) {
                    setMessage("Please check your details.");
                }
                else if (!error.response) {
                    setMessage("Unable to connect to server.");
                }
                else {
                    setMessage("Login failed. Please try again.");
                }

            } else {
                setMessage("Something went wrong.");
            }

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-box">

            <h2>Welcome Back</h2>

            <p className="subtitle">
                Sign in to your WizardIQ account.
            </p>

            <form onSubmit={handleLogin}>

                <div className="input-group">

                    <label htmlFor="email">
                        Email Address
                    </label>

                    <div className="input-field">

                        <Mail size={20} />

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            autoComplete="email"
                            required
                        />

                    </div>

                </div>

                <div className="input-group">

                    <label htmlFor="password">
                        Password
                    </label>

                    <div className="input-field">

                        <Lock size={20} />

                        <input
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            minLength={12}
                            maxLength={128}
                            required
                        />

                        <button
                            type="button"
                            className="eye-button"
                            aria-label="Toggle password visibility"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                        >
                            {showPassword
                                ? <EyeOff size={20} />
                                : <Eye size={20} />
                            }
                        </button>

                    </div>

                </div>

                <button
                    type="submit"
                    className="auth-button"
                    disabled={loading}
                >
                    {loading
                        ? "Signing In..."
                        : "Sign In →"
                    }
                </button>

                <p className="message" aria-live="polite">
                    {message}
                </p>

            </form>

            <p className="switch-text">

                Don't have an account?{" "}

                <button
                    type="button"
                    className="switch-button"
                    onClick={onSwitch}
                    disabled={loading}
                >
                    Create Account
                </button>

            </p>

        </div>
    );
}

export default Login;