
import React, { useState, useEffect } from "react";
import "../../styles/profile.css";
import { useParams } from "react-router-dom";
import api from "../../api";
import getApiErrorMessage from "../../utils/getApiErrorMessage";

const Profile = () => {
    const { id } = useParams();

    const [profile, setProfile] = useState(null);
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setError("");

                const response = await api.get(`/api/food-partner/${id}`);

                setProfile(response.data.foodPartner);
                setVideos(response.data.foodPartner.foodItems || []);
            } catch (error) {
                setError(
                    getApiErrorMessage(
                        error,
                        "Unable to load food partner profile."
                    )
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [id]);

    if (loading) {
        return <p className="empty-state">Loading profile...</p>;
    }

    if (error) {
        return <p className="error-text" role="alert">{error}</p>;
    }

    if (!profile) {
        return <p className="empty-state">Food partner not found.</p>;
    }

    const initials = profile.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word[0].toUpperCase())
        .join("");

    return (
        <main className="profile-page">
            <section className="profile-header">
                <div className="profile-meta">
                    <div
                        className="profile-avatar"
                        aria-label={`${profile.name} logo`}
                    >
                        {initials}
                    </div>

                    <div className="profile-info">
                        <h1 className="profile-pill profile-business">
                            {profile.name}
                        </h1>

                        <p className="profile-pill profile-address">
                            <span aria-hidden="true">📍 </span>
                            {profile.address}
                        </p>

                        {profile.phone && (
                            <a
                                className="profile-pill profile-contact"
                                href={`tel:${profile.phone}`}
                            >
                                <span aria-hidden="true">☎ </span>
                                {profile.phone}
                            </a>
                        )}
                    </div>
                </div>

                <div
                    className="profile-stats"
                    role="list"
                    aria-label="Profile statistics"
                >
                    <div className="profile-stat">
                        <span className="profile-stat-label">
                            Total videos
                        </span>

                        <span className="profile-stat-value">
                            {videos.length}
                        </span>
                    </div>
                </div>
            </section>

            <hr className="profile-sep" />

            <section className="profile-grid" aria-label="Food videos">
                {videos.length === 0 ? (
                    <p className="empty-state">
                        This partner has not uploaded any videos yet.
                    </p>
                ) : (
                    videos.map(video => (
                        <div key={video._id} className="profile-grid-item">
                            <video
                                className="profile-grid-video"
                                src={video.video}
                                controls
                                playsInline
                                preload="metadata"
                            />
                        </div>
                    ))
                )}
            </section>
        </main>
    );
};

export default Profile;
