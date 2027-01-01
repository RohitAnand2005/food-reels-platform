// //Create Server here

// const express = require("express");
// const cookieParser = require("cookie-parser");
// const authRoutes = require('./routes/auth.routes')
// const foodRoutes = require('./routes/food.routes')
// const cors = require('cors')
// const foodPartnerRoutes = require('./routes/food-partner.routes')

// const app = express();

// app.use(cors({
//     origin: [
//         "http://localhost:5173",
//         process.env.FRONTEND_URL
//     ].filter(Boolean),
//     credentials: true
// }));
// app.use(express.json());
// app.use(cookieParser());



// app.use('/api/auth',authRoutes);
// app.use('/api/food',foodRoutes);
// app.use('/api/food-partner',foodPartnerRoutes)


// module.exports = app;



const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const foodRoutes = require("./routes/food.routes");
const foodPartnerRoutes = require("./routes/food-partner.routes");

const {
    notFoundHandler,
    errorHandler
} = require("./middlewares/error.middleware");

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ].filter(Boolean),
    credentials: true
}));

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/food-partner", foodPartnerRoutes);

// Unknown route handler
app.use(notFoundHandler);

// Must remain AFTER routes and notFoundHandler
app.use(errorHandler);

module.exports = app;