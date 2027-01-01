
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const ReelFeed = ({
    items = [],
    onLike,
    onSave,
    emptyMessage = "No videos yet."
}) => {
    const videoRefs = useRef(new Map());
    const [soundEnabled, setSoundEnabled] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const video = entry.target;

                    if (!(video instanceof HTMLVideoElement)) return;

                    if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
                        video.play().catch(() => {
                            // Browser may block autoplay.
                        });
                    } else {
                        video.pause();
                    }
                });
            },
            { threshold: [0, 0.25, 0.6, 0.9, 1] }
        );

        videoRefs.current.forEach((video) => observer.observe(video));

        return () => observer.disconnect();
    }, [items]);

    const setVideoRef = (id) => (element) => {
        if (!element) {
            videoRefs.current.delete(id);
            return;
        }

        videoRefs.current.set(id, element);
        element.muted = !soundEnabled;
    };

    const toggleSound = () => {
        const nextSoundState = !soundEnabled;

        // Change the video mute property immediately during the user's click.
        videoRefs.current.forEach((video) => {
            video.muted = !nextSoundState;
        });

        setSoundEnabled(nextSoundState);
    };

    return (
        <div className="reels-page">
            <div className="reels-feed" role="list">
                {items.length === 0 && (
                    <div className="empty-state">
                        <p>{emptyMessage}</p>
                    </div>
                )}

                {items.map((item) => (
                    <section key={item._id} className="reel" role="listitem">
                        <video
                            ref={setVideoRef(item._id)}
                            className="reel-video"
                            src={item.video}
                            muted={!soundEnabled}
                            playsInline
                            loop
                            preload="metadata"
                        />

                        <button
                            type="button"
                            className="reel-sound-toggle"
                            onClick={toggleSound}
                            aria-label={
                                soundEnabled
                                    ? "Mute videos"
                                    : "Turn on video sound"
                            }
                            aria-pressed={soundEnabled}
                            title={
                                soundEnabled
                                    ? "Mute videos"
                                    : "Turn on sound"
                            }
                        >
                            {soundEnabled ? (
                                <svg
                                    width="21"
                                    height="21"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                                    <path d="M19 5a10 10 0 0 1 0 14" />
                                </svg>
                            ) : (
                                <svg
                                    width="21"
                                    height="21"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                    <line x1="23" y1="9" x2="17" y2="15" />
                                    <line x1="17" y1="9" x2="23" y2="15" />
                                </svg>
                            )}
                        </button>

                        <div className="reel-overlay">
                            <div
                                className="reel-overlay-gradient"
                                aria-hidden="true"
                            />

                            <div className="reel-actions">
                                <div className="reel-action-group">
                                    <button
                                        onClick={onLike ? () => onLike(item) : undefined}
                                        className={`reel-action ${item.isLiked ? "liked" : ""}`}
                                        aria-label="Like"
                                    >
                                        <svg
                                            width="22"
                                            height="22"
                                            viewBox="0 0 24 24"
                                            fill={item.isLiked ? "currentColor" : "none"}
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-8.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
                                        </svg>
                                    </button>
                                    <div className="reel-action__count">
                                        {item.likeCount ?? item.likesCount ?? item.likes ?? 0}
                                    </div>
                                </div>

                                <div className="reel-action-group">
                                    <button
                                        className={`reel-action ${item.isSaved ? "saved" : ""}`}
                                        onClick={onSave ? () => onSave(item) : undefined}
                                        aria-label="Bookmark"
                                    >
                                        <svg
                                            width="22"
                                            height="22"
                                            viewBox="0 0 24 24"
                                            fill={item.isSaved ? "currentColor" : "none"}
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
                                        </svg>
                                    </button>
                                    <div className="reel-action__count">
                                        {item.savesCount ?? item.bookmarks ?? item.saves ?? 0}
                                    </div>
                                </div>

                                <div className="reel-action-group">
                                    <button
                                        className="reel-action"
                                        aria-label="Comments"
                                    >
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
                                            <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                                        </svg>
                                    </button>
                                    <div className="reel-action__count">
                                        {item.commentsCount ?? (
                                            Array.isArray(item.comments)
                                                ? item.comments.length
                                                : 0
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="reel-content">
                                <p
                                    className="reel-description"
                                    title={item.description}
                                >
                                    {item.description}
                                </p>

                                {item.foodPartner && (
                                    <Link
                                        className="reel-btn"
                                        to={"/food-partner/" + item.foodPartner}
                                        aria-label="Visit store"
                                    >
                                        Visit store
                                    </Link>
                                )}
                            </div>
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
};

export default ReelFeed;
