
import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/bottom-nav.css";

const BottomNav = () => {
    return (
        <nav className="bottom-nav" aria-label="Main navigation">
            <div className="bottom-nav__inner">

                {/* Home */}
                <NavLink
                    to="/home"
                    end
                    className={({ isActive }) =>
                        `bottom-nav__item ${isActive ? "is-active" : ""}`
                    }
                >
                    <span className="bottom-nav__icon" aria-hidden="true">
                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M3 10.5 12 3l9 7.5" />
                            <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10" />
                        </svg>
                    </span>
                    <span className="bottom-nav__label">Home</span>
                </NavLink>

                {/* Liked */}
                <NavLink
                    to="/liked"
                    className={({ isActive }) =>
                        `bottom-nav__item ${isActive ? "is-active" : ""}`
                    }
                >
                    <span className="bottom-nav__icon" aria-hidden="true">
                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-8.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
                        </svg>
                    </span>
                    <span className="bottom-nav__label">Liked</span>
                </NavLink>

                {/* Saved */}
                <NavLink
                    to="/saved"
                    className={({ isActive }) =>
                        `bottom-nav__item ${isActive ? "is-active" : ""}`
                    }
                >
                    <span className="bottom-nav__icon" aria-hidden="true">
                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
                        </svg>
                    </span>
                    <span className="bottom-nav__label">Saved</span>
                </NavLink>

            </div>
        </nav>
    );
};

export default BottomNav;
