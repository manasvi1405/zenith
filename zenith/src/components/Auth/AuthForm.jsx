import React, { useState, useEffect } from "react";
import config from "../../config.js";
import { useNavigate } from "react-router-dom";
import "./AuthForm.css";

const AuthForm = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isSignIn, setIsSignIn] = useState(true);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [isOtpValidated, setIsOtpValidated] = useState(false);
    const [isOtpSent, setIsOtpSent] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsSignIn(true);
        }, 200);
        return () => clearTimeout(timer);
    }, []);

    const toggle = () => {
        setIsSignIn(!isSignIn);
        clearFormFields();
    };

    const clearFormFields = () => {
        setUsername("");
        setPassword("");
        setEmail("");
        setConfirmPassword("");
        setOtp("");
        setIsOtpValidated(false);
        setIsOtpSent(false);
    };

    const handleGetOtp = async () => {
        if (!email || !username) {
            console.log("Please fill in both email and username fields");
            return;
        }

        try {
            let otpFormData = new FormData();
            otpFormData.append("email", email);
            otpFormData.append("username", username);

            const otpResponse = await fetch(`${config.API_BASE_URL}/api/otp/generate`, {
                method: "POST",
                body: otpFormData,
            });
            const otpData = await otpResponse.json();
            console.log(otpData.message || "OTP sent to your email.");
            setIsOtpSent(true);
        } catch (error) {
            console.log(`Failed to send OTP: ${error.message}`);
        }
    };

    const validateOtp = async () => {
        try {
            let validateOtpFormData = new FormData();
            validateOtpFormData.append("email", email);
            validateOtpFormData.append("otp", otp);

            const validateOtpResponse = await fetch(`${config.API_BASE_URL}/api/otp/validate`, {
                method: "POST",
                body: validateOtpFormData,
            });

            const validateOtpData = await validateOtpResponse.json();
            if (validateOtpData.message === "OTP is valid") {
                setIsOtpValidated(true);
                console.log("OTP validated successfully!");
            } else {
                console.log("Invalid OTP. Please try again.");
                setIsOtpValidated(false);
            }
        } catch (error) {
            console.log(`OTP validation failed: ${error.message}`);
            setIsOtpValidated(false);
        }
    };

    const handleSignUp = async () => {
        if (!isOtpValidated) {
            console.log("Please validate OTP before signing up");
            return;
        }

        try {
            let signupFormData = new FormData();
            signupFormData.append("email", email);
            signupFormData.append("username", username);
            signupFormData.append("password", password);
            signupFormData.append("confirmPassword", confirmPassword);

            const signupResponse = await fetch(`${config.API_BASE_URL}/api/users/create`, {
                method: "POST",
                body: signupFormData,
            });

            const signupResult = await signupResponse.text();
            console.log(signupResult);
            if (signupResponse.ok) {
                toggle();
            }
        } catch (error) {
            console.log(`Signup failed: ${error.message}`);
        }
    };

    const handleSignIn = async () => {
        try {
            let loginFormData = new FormData();
            loginFormData.append("username", username);
            loginFormData.append("password", password);
    
            const response = await fetch(`${config.API_BASE_URL}/api/users/login`, {
                method: "POST",
                body: loginFormData,
            });
    
            if (response.ok) {
                const data = await response.json();
                sessionStorage.setItem("loggedUser", JSON.stringify(data)); 
                setIsAuthenticated(true); // Update authentication state
                window.dispatchEvent(new Event("storage")); // Trigger event for state update
                navigate("/dashboard");
                console.log(`Login successful! \n${JSON.stringify(data)}`);
            } else {
                console.log("Login failed. Invalid credentials.");
            }
        } catch (error) {
            console.log(`Login failed: ${error.message}`);
        }
    };    

    return (
        <div className={`container ${isSignIn ? "sign-in" : "sign-up"}`}>
            <div className="row">
                {/* Sign Up Section */}
                <div className="col align-items-center flex-col sign-up">
                    <div className="form-wrapper align-items-center">
                        <div className="form sign-up">
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                            </div>
                            <div className="input-group">
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <div className="input-group">
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                            <div className="input-group">
                                <input
                                    type="password"
                                    placeholder="Confirm password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>
                            <div
                                className="input-group"
                                style={{ display: "flex", gap: "10px" }}
                            >
                                <input
                                    type="text"
                                    placeholder="Enter OTP"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    style={{ flex: "2" }}
                                    disabled={!isOtpSent}
                                />
                                <button
                                    onClick={!isOtpSent ? handleGetOtp : validateOtp}
                                    style={{ flex: "1" }}
                                >
                                    {!isOtpSent ? "Get OTP" : "Verify OTP"}
                                </button>
                            </div>
                            <button
                                onClick={handleSignUp}
                                disabled={!isOtpValidated}
                                style={{
                                    opacity: isOtpValidated ? 1 : 0.6,
                                    cursor: isOtpValidated ? "pointer" : "not-allowed",
                                }}
                            >
                                Sign up
                            </button>
                            <p>
                                <span>Already have an account?</span>
                                <b onClick={toggle} className="pointer">
                                    Sign in here
                                </b>
                            </p>
                        </div>
                    </div>
                </div>
                {/* Sign In Section */}
                <div className="col align-items-center flex-col sign-in">
                    <div className="form-wrapper align-items-center">
                        <div className="form sign-in">
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                            </div>
                            <div className="input-group">
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                            <button onClick={handleSignIn}>Sign in</button>
                            <p>
                                <b>Forgot password?</b>
                            </p>
                            <p>
                                <span>Don't have an account?</span>
                                <b onClick={toggle} className="pointer">
                                    Sign up here
                                </b>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="row content-row">
                <div className="col align-items-center flex-col">
                    <div className="text sign-in">
                        <h2>Welcome</h2>
                    </div>
                </div>

                <div className="col align-items-center flex-col">
                    <div className="text sign-up">
                        <h2>Join with us</h2>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthForm;