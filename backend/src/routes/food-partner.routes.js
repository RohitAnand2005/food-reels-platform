// const express = require("express");
// const authUserMiddleware = require("../middlewares/auth.middleware");
// const foodPartnerModel = require("../models/foodpartner.model");
// const foodPartnerController = require('../controllers/foodPartner.controller')

// const router = express.Router();

// router.get('/:id',authUserMiddleware.authUserMiddleware,foodPartnerController.getFoodPartnerById);


// module.exports=router;


const express = require("express");

const authMiddleware = require("../middlewares/auth.middleware");
const foodPartnerController = require("../controllers/foodPartner.controller");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get(
    "/:id",
    authMiddleware.authUserMiddleware,
    asyncHandler(foodPartnerController.getFoodPartnerById)
);

module.exports = router;