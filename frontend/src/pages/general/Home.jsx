// import React, { useEffect, useState } from 'react'
// import api from '../../api';
// import '../../styles/reels.css'
// import ReelFeed from '../../components/ReelFeed'

// const Home = () => {
//     const [ videos, setVideos ] = useState([])
//     // Autoplay behavior is handled inside ReelFeed

//     useEffect(() => {
//         api.get("/api/food", { withCredentials: true })
//             .then(response => {

//                 console.log(response.data);

//                 setVideos(response.data.foodItems)
//             })
//             .catch(error => {
//                 console.error("Failed to fetch videos:", error);
//             });
            
//     }, [])

//     // Using local refs within ReelFeed; keeping map here for dependency parity if needed

//     async function likeVideo(item) {

//         const response = await api.post("/api/food/like", { foodId: item._id }, {withCredentials: true})

//         if(response.data.like){
//             console.log("Video liked");
//             setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v))
//         }else{
//             console.log("Video unliked");
//             setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount - 1 } : v))
//         }
        
//     }

//     async function saveVideo(item) {
//         const response = await api.post("/api/food/save", { foodId: item._id }, { withCredentials: true })
        
//         if(response.data.save){
//             setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount + 1 } : v))
//         }else{
//             setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount - 1 } : v))
//         }
//     }

//     return (
//         <ReelFeed
//             items={videos}
//             onLike={likeVideo}
//             onSave={saveVideo}
//             emptyMessage="No videos available."
//         />
//     )
// }

// export default Home



import  { useEffect, useState } from "react";
import api from "../../api";
import "../../styles/reels.css";
import ReelFeed from "../../components/ReelFeed";
import getApiErrorMessage from "../../utils/getApiErrorMessage";

const Home = () => {
    const [videos, setVideos] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                setError("");

                const response = await api.get("/api/food");
                // setVideos(response.data.foodItems || []);
                const foodItems = response.data.foodItems || [];

                const [likedResponse, savedResponse] = await Promise.all([
                    api.get("/api/food/like"),
                    api.get("/api/food/save")
                ]);

                const likedIds = new Set(
                    (likedResponse.data.likedFoods || [])
                        .filter(item => item.food)
                        .map(item => item.food._id)
                );

                const savedIds = new Set(
                    (savedResponse.data.savedFoods || [])
                        .filter(item => item.food)
                        .map(item => item.food._id)
                );

                setVideos(
                    foodItems.map(video => ({
                        ...video,
                        isLiked: likedIds.has(video._id),
                        isSaved: savedIds.has(video._id)
                    }))
                );
            } catch (error) {
                setError(getApiErrorMessage(error, "Unable to load food videos."));
            } finally {
                setLoading(false);
            }
        };

        fetchVideos();
    }, []);

    async function likeVideo(item) {
        try {
            setError("");

            const response = await api.post("/api/food/like", {
                foodId: item._id
            });

            const isLiked = response.data.like;

            setVideos(prev =>
                prev.map(video =>
                    video._id === item._id
                        ? {
                            ...video,
                            likeCount: Math.max(
                                0,
                                (video.likeCount || 0) + (isLiked ? 1 : -1)
                            )
                        }
                        : video
                )
            
            );

            return isLiked;
        } catch (error) {
            setError(getApiErrorMessage(error, "Unable to update like."));
        }

        
    }

    async function saveVideo(item) {
        try {
            setError("");

            const response = await api.post("/api/food/save", {
                foodId: item._id
            });

            const isSaved = response.data.save;

            setVideos(prev =>
                prev.map(video =>
                    video._id === item._id
                        ? {
                            ...video,
                            savesCount: Math.max(
                                0,
                                (video.savesCount || 0) + (isSaved ? 1 : -1)
                            )
                        }
                        : video
                )
            );
            return isSaved;
            
        } catch (error) {
            setError(getApiErrorMessage(error, "Unable to update saved food."));
        }
    }

    if (loading) {
        return <p className="empty-state">Loading food videos...</p>;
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
                onLike={likeVideo}
                onSave={saveVideo}
                emptyMessage="No videos available."
            />
        </>
    );
};

export default Home;