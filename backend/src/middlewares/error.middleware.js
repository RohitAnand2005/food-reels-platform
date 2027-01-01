function notFoundHandler(req, res, next) {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`
    });
}

function errorHandler(err, req, res, next) {
    console.error("API Error:", err);

    // Multer file upload errors
    if (err.name === "MulterError") {
        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({
                success: false,
                message: "Video must be 100 MB or smaller."
            });
        }

        return res.status(400).json({
            success: false,
            message: "Video upload failed. Please check the selected file."
        });
    }

    // Invalid MongoDB ID
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid ID provided."
        });
    }

    // Duplicate MongoDB value, such as an existing email
    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "An account with these details already exists."
        });
    }

    // MongoDB validation error
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Please check the submitted details."
        });
    }

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.statusCode
            ? err.message
            : "Something went wrong. Please try again later."
    });
}

module.exports = {
    notFoundHandler,
    errorHandler
};