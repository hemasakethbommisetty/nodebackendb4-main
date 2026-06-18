const { addrecipe, getall, getbyid, updaterecipe, deleterecipe } = require("../controller/recipeController");
const express = require("express");
const router = express.Router();
const multer = require("multer");
const auth = require("../middleware/authMiddleware");

const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer Storage using Cloudinary
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "recipes",
        allowed_formats: ["jpg", "jpeg", "png"],
    },
});

// Multer Middleware
const upload = multer({ storage });

// Routes
router.post("/add/recipe", upload.single("image"), addrecipe);

router.get("/get/recipes", auth, getall);

router.get("/get/recipes/:id", getbyid);

router.put("/update/recipes/:id", updaterecipe);

router.delete("/del/recipes/:id", deleterecipe);

module.exports = router;