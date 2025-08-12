const express = require("express");
const { createUser, loginUser, addItem, getItems } = require("../Controllers/User");
const { userValidationRules, validate } = require("../MiddleWare/userValidation");
const fs=require("fs");
const multer=require("multer");
const path = require("path");
const { auth } = require("../MiddleWare/TokenValidate");

const router = express.Router();

const uploadDir = "uploads";

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/create", userValidationRules, validate, createUser);
router.post("/login",loginUser);
router.post("/addItems", upload.single("image"),addItem);
router.get("/getItems",auth,getItems);
module.exports = router;
