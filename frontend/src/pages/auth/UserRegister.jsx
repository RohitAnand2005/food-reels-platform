// // import React from 'react';
// import { Link } from 'react-router-dom';
// import '../../styles/auth-shared.css';
// import api from '../../api';
// import { useNavigate } from 'react-router-dom';

// const UserRegister = () => {

//     const navigate = useNavigate();

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         try {
//             setError("");
//             setLoading(true);

//             const firstName = e.target.firstName.value.trim();
//             const lastName = e.target.lastName.value.trim();
//             const email = e.target.email.value.trim();
//             const password = e.target.password.value;

//             await api.post("/api/auth/user/register", {
//                 fullName: `${firstName} ${lastName}`.trim(),
//                 email,
//                 password
//             });

//             navigate("/home");
//         } catch (error) {
//             setError(getApiErrorMessage(error, "Registration failed."));
//         } finally {
//             setLoading(false);
//         }
//     };

//     };

//     return (
//         <div className="auth-page-wrapper">
//             <div className="auth-card" role="region" aria-labelledby="user-register-title">
//                 <header>
//                     <h1 id="user-register-title" className="auth-title">Create your account</h1>
//                     <p className="auth-subtitle">Join to explore and enjoy delicious meals.</p>
//                 </header>
//                 <nav className="auth-alt-action" style={{ marginTop: '-4px' }}>
//                     <strong style={{ fontWeight: 600 }}>Switch:</strong> <Link to="/user/register">User</Link> • <Link to="/food-partner/register">Food partner</Link>
//                 </nav>
//                 <form className="auth-form" onSubmit={handleSubmit} noValidate>
//                     <div className="two-col">
//                         <div className="field-group">
//                             <label htmlFor="firstName">First Name</label>
//                             <input id="firstName" name="firstName" placeholder="Jane" autoComplete="given-name" />
//                         </div>
//                         <div className="field-group">
//                             <label htmlFor="lastName">Last Name</label>
//                             <input id="lastName" name="lastName" placeholder="Doe" autoComplete="family-name" />
//                         </div>
//                     </div>
//                     <div className="field-group">
//                         <label htmlFor="email">Email</label>
//                         <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
//                     </div>
//                     <div className="field-group">
//                         <label htmlFor="password">Password</label>
//                         <input id="password" name="password" type="password" placeholder="••••••••" autoComplete="new-password" />
//                     </div>
//                     <button className="auth-submit" type="submit">Sign Up</button>
//                 </form>
//                 <div className="auth-alt-action">
//                     Already have an account? <Link to="/user/login">Sign in</Link>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default UserRegister;




import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "../../styles/auth-shared.css";
import api from "../../api";
import getApiErrorMessage from "../../utils/getApiErrorMessage";

const UserRegister = () => {
    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const firstName = e.target.firstName.value.trim();
        const lastName = e.target.lastName.value.trim();
        const email = e.target.email.value.trim();
        const password = e.target.password.value;

        try {
            setError("");
            setLoading(true);

            await api.post("/api/auth/user/register", {
                fullName: `${firstName} ${lastName}`.trim(),
                email,
                password
            });

            navigate("/home");
        } catch (error) {
            setError(
                getApiErrorMessage(error, "Registration failed. Please try again.")
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page-wrapper">
            <div
                className="auth-card"
                role="region"
                aria-labelledby="user-register-title"
            >
                <header>
                    <h1 id="user-register-title" className="auth-title">
                        Create your account
                    </h1>

                    <p className="auth-subtitle">
                        Join to explore and enjoy delicious meals.
                    </p>
                </header>

                <nav
                    className="auth-alt-action"
                    style={{ marginTop: "-4px" }}
                >
                    <strong style={{ fontWeight: 600 }}>Switch:</strong>{" "}
                    <Link to="/user/register">User</Link>
                    {" • "}
                    <Link to="/food-partner/register">Food partner</Link>
                </nav>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="two-col">
                        <div className="field-group">
                            <label htmlFor="firstName">First Name</label>

                            <input
                                id="firstName"
                                name="firstName"
                                placeholder="Jane"
                                autoComplete="given-name"
                                required
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor="lastName">Last Name</label>

                            <input
                                id="lastName"
                                name="lastName"
                                placeholder="Doe"
                                autoComplete="family-name"
                                required
                            />
                        </div>
                    </div>

                    <div className="field-group">
                        <label htmlFor="email">Email</label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="field-group">
                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Create password"
                            autoComplete="new-password"
                            minLength={6}
                            required
                        />
                    </div>

                    {error && (
                        <p className="error-text" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        className="auth-submit"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Creating account..." : "Sign Up"}
                    </button>
                </form>

                <div className="auth-alt-action">
                    Already have an account?{" "}
                    <Link to="/user/login">Sign in</Link>
                </div>
            </div>
        </div>
    );
};

export default UserRegister;
