import { useState } from "react";
import type { FormEvent } from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { registerUser } from "../services/authService";
import axios from "axios";

interface Props {
    onSwitch: () => void;
}

function Register({ onSwitch }: Props) {

    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRegister(
        e: FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);

        const name = String(formData.get("name")).trim();
        const email = String(formData.get("email")).trim();
        const password = String(formData.get("password"));

        try {
            setLoading(true);
            setMessage("Creating account...");

            await registerUser(name, email, password);

            setMessage("Account created successfully!");
            form.reset();
            setShowPassword(false);

        } catch (error) {

            if (axios.isAxiosError(error)) {

                if (error.response?.status === 409) {
                    setMessage("Email already registered.");
                }
                else if (error.response?.status === 422) {
                    setMessage("Please check your details.");
                }
                else if (!error.response) {
                    setMessage("Unable to connect to server.");
                }
                else {
                    setMessage("Registration failed.");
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

            <h2>Create Account</h2>

            <p className="subtitle">
                Start discovering business opportunities.
            </p>

            <form onSubmit={handleRegister}>

                <div className="input-group">

                    <label htmlFor="name">
                        Full Name
                    </label>

                    <div className="input-field">

                        <User size={20} />

                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Enter your name"
                            autoComplete="name"
                            maxLength={80}
                            required
                        />

                    </div>

                </div>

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
                            placeholder="Minimum 12 characters"
                            autoComplete="new-password"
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
                        ? "Creating Account..."
                        : "Create Account →"
                    }
                </button>

                <p className="message" aria-live="polite">
                    {message}
                </p>

            </form>

            <p className="switch-text">

                Already have an account?{" "}

                <button
                    type="button"
                    className="switch-button"
                    onClick={onSwitch}
                    disabled={loading}
                >
                    Sign In
                </button>

            </p>

        </div>
    );
}

export default Register;