
import React, { useEffect, useState } from "react";
import "../../styles/reels.css";
import api from "../../api";
import ReelFeed from "../../components/ReelFeed";
import getApiErrorMessage from "../../utils/getApiErrorMessage";

const Liked = () => {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchLikedVideos = async () => {
            try {
                setError("");

                const response = await api.get("/api/food/like");

                const likedFoods = (response.data.likedFoods || [])
                    .filter(item => item.food)
                    .map(item => ({
                        _id: item.food._id,
                        name: item.food.name,
                        video: item.food.video,
                        description: item.food.description,
                        likeCount: item.food.likeCount,
                        savesCount: item.food.savesCount,
                        foodPartner: item.food.foodPartner
                    }));

                setVideos(likedFoods);
            } catch (error) {
                setError(
                    getApiErrorMessage(
                        error,
                        "Unable to load liked videos."
                    )
                );
            } finally {
                setLoading(false);
            }
        };

        fetchLikedVideos();
    }, []);

    const unlikeVideo = async (item) => {
        try {
            setError("");

            await api.post("/api/food/like", {
                foodId: item._id
            });

            setVideos(prev =>
                prev.filter(video => video._id !== item._id)
            );
        } catch (error) {
            setError(
                getApiErrorMessage(
                    error,
                    "Unable to remove liked video."
                )
            );
        }
    };

    if (loading) {
        return <p className="empty-state">Loading liked videos...</p>;
    }

    return (
        <>
            {error && (
                <p className="error-text" role="alert">
                    {error}
                </p>
            )}

            <ReelFeed
                items={videos}
                onLike={unlikeVideo}
                emptyMessage="You haven't liked any videos yet."
            />
        </>
    );
};

export default Liked;
