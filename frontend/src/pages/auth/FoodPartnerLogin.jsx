
// import '../../styles/auth-shared.css';
// import api from '../../api';
// import { useNavigate } from 'react-router-dom';

// const FoodPartnerLogin = () => {

//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const email = e.target.email.value;
//     const password = e.target.password.value;

//     const response = await api.post("/api/auth/food-partner/login", {
//       email,
//       password
//     }, { withCredentials: true });

//     console.log(response.data);

//     navigate("/create-food"); // Redirect to create food page after login

//   };

//   return (
//     <div className="auth-page-wrapper">
//       <div className="auth-card" role="region" aria-labelledby="partner-login-title">
//         <header>
//           <h1 id="partner-login-title" className="auth-title">Partner login</h1>
//           <p className="auth-subtitle">Access your dashboard and manage orders.</p>
//         </header>
//         <form className="auth-form" onSubmit={handleSubmit} noValidate>
//           <div className="field-group">
//             <label htmlFor="email">Email</label>
//             <input id="email" name="email" type="email" placeholder="business@example.com" autoComplete="email" />
//           </div>
//           <div className="field-group">
//             <label htmlFor="password">Password</label>
//             <input id="password" name="password" type="password" placeholder="Password" autoComplete="current-password" />
//           </div>
//           <button className="auth-submit" type="submit">Sign In</button>
//         </form>
//         <div className="auth-alt-action">
//           New partner? <a href="/food-partner/register">Create an account</a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FoodPartnerLogin;




import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "../../styles/auth-shared.css";
import api from "../../api";
import getApiErrorMessage from "../../utils/getApiErrorMessage";

const FoodPartnerLogin = () => {
    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const email = e.target.email.value.trim();
        const password = e.target.password.value;

        try {
            setError("");
            setLoading(true);

            await api.post("/api/auth/food-partner/login", {
                email,
                password
            });

            navigate("/create-food");
        } catch (error) {
            setError(
                getApiErrorMessage(error, "Login failed. Please try again.")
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
                aria-labelledby="partner-login-title"
            >
                <header>
                    <h1 id="partner-login-title" className="auth-title">
                        Partner login
                    </h1>

                    <p className="auth-subtitle">
                        Access your dashboard and manage your food videos.
                    </p>
                </header>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="field-group">
                        <label htmlFor="email">Email</label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="business@example.com"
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
                            placeholder="Password"
                            autoComplete="current-password"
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
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <div className="auth-alt-action">
                    New partner?{" "}
                    <Link to="/food-partner/register">
                        Create an account
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FoodPartnerLogin;
