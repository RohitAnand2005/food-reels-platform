// const foodModel = require('../models/food.model');
// const storageService = require('../services/storage.service')
// // const {v4:uuid} = require('uuid')
// const { randomUUID } = require('crypto');
// const likeModel = require('../models/likes.model');
// const saveModel = require('../models/save.model')

// async function createFood(req,res){

//     // console.log(req.body) //ANY FILES SENT IN EXPRESS SERVER CANT READ IT BY DEFAULT HENCE WE USE A PACKAGE "MULTER".
//     // console.log(req.file);

//     if (!req.file) {
//         return res.status(400).json({
//             message: "Please upload a video"
//         });
//     }

//     const fileUploadResult = await storageService.uploadFile(req.file.buffer, randomUUID());
    
//     const foodItem = await foodModel.create({
//         name : req.body.name,
//         description : req.body.description,
//         video : fileUploadResult.url,
//         foodPartner : req.foodPartner._id,
//     })

//     res.status(201).json({
//         message : "food created successfully!",
//         food:foodItem
//     })
// }

// async function getFoodItems(req,res){
//     const foodItems = await foodModel.find({});
//     res.status(200).json({
//         message : 'Food items fetched successfully',
//         foodItems
//     })
// }

// async function likeFood(req,res){
//     const {foodId} = req.body;
//     const user = req.user;
    
//     const isAlreadyLiked= await likeModel.findOne({
//         user:user._id,
//         food:foodId,
//     })

//     if(isAlreadyLiked){
//         //Unlike if already liked
//         await likeModel.deleteOne({
//             user:user._id,
//             food:foodId,
//         });

//         await foodModel.findByIdAndUpdate(foodId,{
//             $inc : {likeCount:-1}
//         })

//         return res.status(200).json({
//             message:'Food Item Unliked Successfully',
//             like: false
//         });
//     }

//     const like = await likeModel.create({
//         user:user._id,
//         food:foodId,
//     });

//     await foodModel.findByIdAndUpdate(foodId,{
//             $inc : {likeCount:1}
//     })

//     res.status(201).json({
//         message:'Food Liked Successfully!',
//         like: true
//     })
// }


// async function saveFood(req, res) {

//     const { foodId } = req.body;
//     const user = req.user;

//     const isAlreadySaved = await saveModel.findOne({
//         user: user._id,
//         food: foodId
//     })

//     if (isAlreadySaved) {
//         await saveModel.deleteOne({
//             user: user._id,
//             food: foodId
//         })

//         await foodModel.findByIdAndUpdate(foodId, {
//             $inc: { savesCount: -1 }
//         })

//         return res.status(200).json({
//             message: "Food unsaved successfully",
//             save: false
//         })
//     }

//     const save = await saveModel.create({
//         user: user._id,
//         food: foodId
//     })

//     await foodModel.findByIdAndUpdate(foodId, {
//         $inc: { savesCount: 1 }
//     })

//     return res.status(201).json({
//         message: "Food saved successfully",
//         save: true,
//         saved: save
//     })

// }

// // async function getSaveFood(req, res) {

// //     const user = req.user;

// //     const savedFoods = await saveModel.find({ user: user._id }).populate('food');

// //     // if (!savedFoods || savedFoods.length === 0) {
// //     //     return res.status(404).json({ message: "No saved foods found" });
// //     // }

// //     async function getSaveFood(req, res) {
// //         const savedFoods = await saveModel
// //             .find({ user: req.user._id })
// //             .populate('food');

// //         res.status(200).json({
// //             message: "Saved foods retrieved successfully",
// //             savedFoods: savedFoods.filter(item => item.food)
// //         });
// //     }

// //     res.status(200).json({
// //         message: "Saved foods retrieved successfully",
// //         savedFoods
// //     });

// // }




// async function getSaveFood(req, res) {
//     const savedFoods = await saveModel
//         .find({ user: req.user._id })
//         .populate('food');

//     res.status(200).json({
//         message: "Saved foods retrieved successfully",
//         savedFoods: savedFoods.filter(item => item.food)
//     });
// }


// module.exports ={createFood,
//     getFoodItems,
//     likeFood,
//     saveFood,
//     getSaveFood,
// };




const mongoose = require("mongoose");
const { randomUUID } = require("crypto");

const foodModel = require("../models/food.model");
const storageService = require("../services/storage.service");
const likeModel = require("../models/likes.model");
const saveModel = require("../models/save.model");

async function createFood(req, res) {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Food name is required."
        });
    }

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Please upload a video."
        });
    }

    const fileUploadResult = await storageService.uploadFile(
        req.file.buffer,
        randomUUID()
    );

    if (!fileUploadResult || !fileUploadResult.url) {
        throw new Error("Video upload failed.");
    }

    const foodItem = await foodModel.create({
        name: name.trim(),
        description: description?.trim() || "",
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
    });

    return res.status(201).json({
        success: true,
        message: "Food created successfully!",
        food: foodItem
    });
}

async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({})
        .sort({ createdAt: -1 });

    return res.status(200).json({
        success: true,
        message: "Food items fetched successfully.",
        foodItems
    });
}

async function likeFood(req, res) {
    const { foodId } = req.body;

    if (!mongoose.isValidObjectId(foodId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid food ID."
        });
    }

    const food = await foodModel.findById(foodId);

    if (!food) {
        return res.status(404).json({
            success: false,
            message: "Food item not found."
        });
    }

    const userId = req.user._id;

    const existingLike = await likeModel.findOne({
        user: userId,
        food: foodId
    });

    if (existingLike) {
        await likeModel.deleteOne({ _id: existingLike._id });

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
        });

        return res.status(200).json({
            success: true,
            message: "Food unliked successfully.",
            like: false
        });
    }

    await likeModel.create({
        user: userId,
        food: foodId
    });

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    });

    return res.status(201).json({
        success: true,
        message: "Food liked successfully.",
        like: true
    });
}

async function saveFood(req, res) {
    const { foodId } = req.body;

    if (!mongoose.isValidObjectId(foodId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid food ID."
        });
    }

    const food = await foodModel.findById(foodId);

    if (!food) {
        return res.status(404).json({
            success: false,
            message: "Food item not found."
        });
    }

    const userId = req.user._id;

    const existingSave = await saveModel.findOne({
        user: userId,
        food: foodId
    });

    if (existingSave) {
        await saveModel.deleteOne({ _id: existingSave._id });

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { savesCount: -1 }
        });

        return res.status(200).json({
            success: true,
            message: "Food unsaved successfully.",
            save: false
        });
    }

    await saveModel.create({
        user: userId,
        food: foodId
    });

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { savesCount: 1 }
    });

    return res.status(201).json({
        success: true,
        message: "Food saved successfully.",
        save: true
    });
}

async function getSaveFood(req, res) {
    const savedFoods = await saveModel
        .find({ user: req.user._id })
        .populate("food");

    return res.status(200).json({
        success: true,
        message: "Saved foods retrieved successfully.",
        savedFoods: savedFoods.filter(item => item.food)
    });
}

async function getLikedFood(req, res) {
    const likedFoods = await likeModel
        .find({ user: req.user._id })
        .populate("food");

    return res.status(200).json({
        success: true,
        message: "Liked foods retrieved successfully.",
        likedFoods: likedFoods.filter(item => item.food)
    });
}

module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood,
    getSaveFood,
    getLikedFood
};