// const express = require('express');
// const authController = require('../controllers/auth.controller')

// const router = express.Router();

// //USER Auth APIs
// router.post('/user/register',authController.registerUser);
// router.post('/user/login',authController.loginUser);
// router.get('/user/logout',authController.logoutUser);

// //FOOD-PARTNER Auth APIs
// router.post('/food-partner/register',authController.registerFoodPartner);
// router.post('/food-partner/login',authController.loginFoodPartner);
// router.get('/food-partner/logout',authController.logoutFoodPartner);




// module.exports = router;



const express = require("express");
const authController = require("../controllers/auth.controller");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

// User authentication
router.post("/user/register", asyncHandler(authController.registerUser));
router.post("/user/login", asyncHandler(authController.loginUser));
router.get("/user/logout", authController.logoutUser);

// Food partner authentication
router.post("/food-partner/register", asyncHandler(authController.registerFoodPartner));
router.post("/food-partner/login", asyncHandler(authController.loginFoodPartner));
router.get("/food-partner/logout", authController.logoutFoodPartner);

module.exports = router;