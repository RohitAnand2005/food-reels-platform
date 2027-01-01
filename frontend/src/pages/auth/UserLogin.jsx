// import '../../styles/auth-shared.css';
// import api from '../../api';
// import { useNavigate } from 'react-router-dom';
// // import getApiErrorMessage from "../../utils/getApiErrorMessage";

// const UserLogin = () => {

//   const navigate = useNavigate();

//     const handleSubmit = async (e) => {
//       e.preventDefault(); 
     

//       try{
//           const email = e.target.email.value;
//           const password = e.target.password.value;

//           await api.post("/api/auth/user/login", {
//               email,
//               password
//           });

//           navigate("/home");

//       } catch (error) {
//           console.error(
//               error.response?.data?.message || error.message
//           );

//           alert(
//               error.response?.data?.message ||
//               "Login failed. Please try again."
//           );
//       }
//   };

//   return (
//     <div className="auth-page-wrapper">
//       <div className="auth-card" role="region" aria-labelledby="user-login-title">
//         <header>
//           <h1 id="user-login-title" className="auth-title">Welcome back</h1>
//           <p className="auth-subtitle">Sign in to continue your food journey.</p>
//         </header>
//         <form className="auth-form" onSubmit={handleSubmit} noValidate>
//           <div className="field-group">
//             <label htmlFor="email">Email</label>
//             <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
//           </div>
//           <div className="field-group">
//             <label htmlFor="password">Password</label>
//             <input id="password" name="password" type="password" placeholder="••••••••" autoComplete="current-password" />
//           </div>
//           <button className="auth-submit" type="submit">Sign In</button>
//         </form>
//         <div className="auth-alt-action">
//           New here? <a href="/user/register">Create account</a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserLogin;




import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "../../styles/auth-shared.css";
import api from "../../api";
import getApiErrorMessage from "../../utils/getApiErrorMessage";

const UserLogin = () => {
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

            await api.post("/api/auth/user/login", {
                email,
                password
            });

            navigate("/home");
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
                aria-labelledby="user-login-title"
            >
                <header>
                    <h1 id="user-login-title" className="auth-title">
                        Welcome back
                    </h1>

                    <p className="auth-subtitle">
                        Sign in to continue your food journey.
                    </p>
                </header>

                <form className="auth-form" onSubmit={handleSubmit}>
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
                    New here? <Link to="/user/register">Create account</Link>
                </div>
            </div>
        </div>
    );
};

export default UserLogin;
