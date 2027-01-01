// // const foodPartnerModel = require('../models/foodpartner.model');
// // const foodModel = require('../models/food.model')

// // async function getFoodPartnerById(req,res){
// //     const foodPartnerId = req.params.id;

// //     const foodPartner = await foodPartnerModel.findById(foodPartnerId);

// //     const foodItemsByFoodPartner = await foodModel.find({foodPartner:foodPartnerId})
// //     if (!foodPartner) {
// //         return res.status(404).json({ message: "Food partner not found" });
// //     }

// //     res.status(200).json({
// //         message: "Food partner retrieved successfully",
// //         foodPartner: {
// //             _id: foodPartner._id,
// //             name: foodPartner.name,
// //             address: foodPartner.address,
// //             foodItems: foodItemsByFoodPartner
// //         }

// //     });
// // }

// // module.exports = {
// //     getFoodPartnerById
// // };



// const foodPartnerModel = require("../models/foodpartner.model");
// const foodModel = require("../models/food.model");

// async function getFoodPartnerById(req, res) {
//     const foodPartnerId = req.params.id;

//     const foodPartner = await foodPartnerModel.findById(foodPartnerId);

//     if (!foodPartner) {
//         return res.status(404).json({
//             success: false,
//             message: "Food partner not found."
//         });
//     }

//     const foodItemsByFoodPartner = await foodModel.find({
//         foodPartner: foodPartnerId
//     });

//     return res.status(200).json({
//         success: true,
//         message: "Food partner retrieved successfully.",
//         foodPartner: {
//             _id: foodPartner._id,
//             name: foodPartner.name,
//             address: foodPartner.address,
//             foodItems: foodItemsByFoodPartner
//         }
//     });
// }

// module.exports = {
//     getFoodPartnerById
// };



const foodPartnerModel = require("../models/foodpartner.model");
const foodModel = require("../models/food.model");

async function getFoodPartnerById(req, res) {
    const foodPartnerId = req.params.id;

    const foodPartner = await foodPartnerModel.findById(foodPartnerId);

    if (!foodPartner) {
        return res.status(404).json({
            success: false,
            message: "Food partner not found."
        });
    }

    const foodItemsByFoodPartner = await foodModel.find({
        foodPartner: foodPartnerId
    });

    return res.status(200).json({
        success: true,
        message: "Food partner retrieved successfully.",
        foodPartner: {
            _id: foodPartner._id,
            name: foodPartner.name,
            phone: foodPartner.phone,
            address: foodPartner.address,
            foodItems: foodItemsByFoodPartner
        }
    });
}

module.exports = {
    getFoodPartnerById
};