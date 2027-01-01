// // const foodPartnerModel = require('../models/foodpartner.model');
// // const userModel = require('../models/user.model')
// // const jwt = require('jsonwebtoken');

// // async function authFoodPartnerMiddleware(req,res,next){
// //     const token = req.cookies.token;

// //     if(!token){
// //         return res.status(401).json({
// //             message : 'Unautherized Access'
// //         })
// //     }
// //     if (decoded.role !== "foodPartner") {
// //         return res.status(403).json({ message: "Food partner access only" });
// //     }

// //     try{
// //         const decoded = jwt.verify(token,process.env.JWT_SECRET);
// //         const foodPartner = await foodPartnerModel.findById(decoded._id);

// //         if (!foodPartner) {
// //             return res.status(401).json({ message: "Food partner not found" });
// //         }

// //         req.foodPartner = foodPartner;  //WE CREATE AND SET A NEW PROPERTY IN THE REQUEST HERE.

// //         next();

// //     }catch(err){
// //         return res.status(401).json({
// //             message : "Invalid token"
// //         })
// //     }
// // }

// // async function authUserMiddleware(req,res,next){
// //     const token = req.cookies.token;

// //     if(!token){
// //         return res.status(401).json({
// //             message : 'Unautherized Access'
// //         })
// //     }
// //     if (decoded.role !== "user") {
// //         return res.status(403).json({ message: "User access only" });
// //     }

// //     try{
// //         const decoded = jwt.verify(token,process.env.JWT_SECRET);
// //         const user = await userModel.findById(decoded._id);

// //         if (!user) {
// //             return res.status(401).json({ message: "User not found" });
// //         }

// //         req.user = user;

// //         next()

// //     }catch(err){
// //         return res.status(401).json({
// //             message : "Invalid token"
// //         })
// //     }
// // }

// // module.exports = {
// //     authFoodPartnerMiddleware,
// //     authUserMiddleware
// // };




// const foodPartnerModel = require('../models/foodpartner.model');
// const userModel = require('../models/user.model');
// const jwt = require('jsonwebtoken');

// async function authFoodPartnerMiddleware(req, res, next) {
//     const token = req.cookies.token;

//     if (!token) {
//         return res.status(401).json({
//             message: "Unauthorized Access"
//         });
//     }

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);

//         if (decoded.role !== "foodPartner") {
//             return res.status(403).json({
//                 message: "Food partner access only"
//             });
//         }

//         const foodPartner = await foodPartnerModel.findById(decoded._id);

//         if (!foodPartner) {
//             return res.status(401).json({
//                 message: "Food partner not found"
//             });
//         }

//         req.foodPartner = foodPartner;
//         next();

//     } catch (error) {
//         return res.status(401).json({
//             message: "Invalid token"
//         });
//     }
// }

// async function authUserMiddleware(req, res, next) {
//     const token = req.cookies.token;

//     if (!token) {
//         return res.status(401).json({
//             message: "Unauthorized Access"
//         });
//     }

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);

//         if (decoded.role !== "user") {
//             return res.status(403).json({
//                 message: "User access only"
//             });
//         }

//         const user = await userModel.findById(decoded._id);

//         if (!user) {
//             return res.status(401).json({
//                 message: "User not found"
//             });
//         }

//         req.user = user;
//         next();

//     } catch (error) {
//         return res.status(401).json({
//             message: "Invalid token"
//         });
//     }
// }

// module.exports = {
//     authFoodPartnerMiddleware,
//     authUserMiddleware
// };


const foodPartnerModel = require("../models/foodpartner.model");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function authFoodPartnerMiddleware(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Please log in to continue."
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Your session is invalid or expired. Please log in again."
        });
    }

    if (decoded.role !== "foodPartner") {
        return res.status(403).json({
            success: false,
            message: "Food partner access only."
        });
    }

    const foodPartner = await foodPartnerModel.findById(decoded._id);

    if (!foodPartner) {
        return res.status(401).json({
            success: false,
            message: "Food partner account not found."
        });
    }

    req.foodPartner = foodPartner;
    next();
}

async function authUserMiddleware(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Please log in to continue."
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Your session is invalid or expired. Please log in again."
        });
    }

    if (decoded.role !== "user") {
        return res.status(403).json({
            success: false,
            message: "User access only."
        });
    }

    const user = await userModel.findById(decoded._id);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "User account not found."
        });
    }

    req.user = user;
    next();
}

module.exports = {
    authFoodPartnerMiddleware,
    authUserMiddleware
};