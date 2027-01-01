// import React, { useEffect, useState } from 'react'
// import '../../styles/reels.css'
// import api from '../../api';
// import ReelFeed from '../../components/ReelFeed'

// const Saved = () => {
//     const [ videos, setVideos ] = useState([])

//     useEffect(() => {
//         api.get("/api/food/save", { withCredentials: true })
//             .then(response => {
//                 const savedFoods = response.data.savedFoods.map((item) => ({
//                     _id: item.food._id,
//                     video: item.food.video,
//                     description: item.food.description,
//                     likeCount: item.food.likeCount,
//                     savesCount: item.food.savesCount,
//                     commentsCount: item.food.commentsCount,
//                     foodPartner: item.food.foodPartner,
//                 }))
//                 setVideos(savedFoods)
//             })
//     }, [])

//     const removeSaved = async (item) => {
//         try {
//             await api.post("/api/food/save", { foodId: item._id }, { withCredentials: true })
//             setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: Math.max(0, (v.savesCount ?? 1) - 1) } : v))
//         } catch {
//             // noop
//         }
//     }

//     return (
//         <ReelFeed
//             items={videos}
//             onSave={removeSaved}
//             emptyMessage="No saved videos yet."
//         />
//     )
// }

// export default Saved



import React, { useEffect, useState } from "react";
import "../../styles/reels.css";
import api from "../../api";
import ReelFeed from "../../components/ReelFeed";
import getApiErrorMessage from "../../utils/getApiErrorMessage";

const Saved = () => {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSavedVideos = async () => {
            try {
                const response = await api.get("/api/food/save");

                const savedFoods = response.data.savedFoods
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

                setVideos(savedFoods);
            } catch (error) {
                setError(getApiErrorMessage(error, "Unable to load saved videos."));
            } finally {
                setLoading(false);
            }
        };

        fetchSavedVideos();
    }, []);

    const removeSaved = async (item) => {
        try {
            setError("");

            await api.post("/api/food/save", {
                foodId: item._id
            });

            setVideos(prev =>
                prev.filter(video => video._id !== item._id)
            );
        } catch (error) {
            setError(getApiErrorMessage(error, "Unable to remove saved video."));
        }
    };

    if (loading) {
        return <p className="empty-state">Loading saved videos...</p>;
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
                onSave={removeSaved}
                emptyMessage="No saved videos yet."
            />
        </>
    );
};

export default Saved;