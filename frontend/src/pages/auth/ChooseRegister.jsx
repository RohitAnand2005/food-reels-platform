
import { Link } from "react-router-dom";
import "../../styles/auth-shared.css";

const ChooseRegister = () => {
    return (
        <main className="auth-page-wrapper">
            <section
                className="auth-card"
                aria-labelledby="choose-register-title"
            >
                <header>
                    <h1 id="choose-register-title" className="auth-title">
                        Join our community
                    </h1>

                    <p className="auth-subtitle">
                        Choose how you'd like to use the platform.
                    </p>
                </header>

                <div className="auth-choice-list">
                    <Link
                        to="/user/register"
                        className="auth-choice-link primary"
                    >
                        <span>Continue as a user</span>
                        <span aria-hidden="true">→</span>
                    </Link>

                    <Link
                        to="/food-partner/register"
                        className="auth-choice-link"
                    >
                        <span>Register as a food partner</span>
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div className="auth-alt-action">
                    Already have an account?{" "}
                    <Link to="/user/login">Sign in</Link>
                </div>
            </section>
        </main>
    );
};

export default ChooseRegister;
