// const express = require('express');
// const foodController = require('../controllers/food.controller')
// const authMidlleware = require('../middlewares/auth.middleware');
// const multer = require("multer");


// const upload = multer({
//     storage : multer.memoryStorage(),
// })


// const router = express.Router();


// //THIS IS A PROTECTED API(OPEN FOR FOOD-PARTNERS ONLY) AND MIDDILEWARE DOES THE PROTECTION.
// router.post('/', authMidlleware.authFoodPartnerMiddleware, upload.single('video'), foodController.createFood);

// //THIS IS A PROTECTED API(OPEN FOR USERS ONLY)
// router.get('/',authMidlleware.authUserMiddleware,foodController.getFoodItems);

// router.post('/like',authMidlleware.authUserMiddleware,foodController.likeFood);

// router.post('/save',authMidlleware.authUserMiddleware,foodController.saveFood);

// router.get('/save',authMidlleware.authUserMiddleware,foodController.getSaveFood);

// module.exports = router;



const express = require("express");
const multer = require("multer");

const foodController = require("../controllers/food.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 100 * 1024 * 1024 // 100 MB
    }
});

// Food partner: upload food video
router.post(
    "/",
    authMiddleware.authFoodPartnerMiddleware,
    upload.single("video"),
    asyncHandler(foodController.createFood)
);

// User: view food videos
router.get(
    "/",
    authMiddleware.authUserMiddleware,
    asyncHandler(foodController.getFoodItems)
);

// User: like/unlike food
router.post(
    "/like",
    authMiddleware.authUserMiddleware,
    asyncHandler(foodController.likeFood)
);

// User: save/unsave food
router.post(
    "/save",
    authMiddleware.authUserMiddleware,
    asyncHandler(foodController.saveFood)
);

// User: get saved food
router.get(
    "/save",
    authMiddleware.authUserMiddleware,
    asyncHandler(foodController.getSaveFood)
);

// User: get all liked food videos
router.get(
    "/like",
    authMiddleware.authUserMiddleware,
    asyncHandler(foodController.getLikedFood)
);

module.exports = router;