const User = require("../Models/User");
const Menu = require("../Models/Menu");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports.createUser = async (req, res) => {
  console.log("request ", req.body);
  const { name, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        status: false,
        message: "Already exist",  
      });
    }
    const salt = await bcrypt.genSalt();
    const securedPassword = await bcrypt.hash(password, salt);
    const user = await User.create({ name, email, password: securedPassword });
    const token = jwt.sign(user, process.env.jwtSecret);
    res.status(201).json({
      status: true,
      message: "User create successfully",
      data: user,
      token: token,
    });
  } catch (error) {
    console.log("catch error", error);
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
module.exports.addItem = async (req, res) => {
  try {
    const { name, half, full } = req.body;
    const image = req.file?.filename;

    if (!image) {
      return res.status(400).json({ status: false, message: "Image is required" });
    }

    const newItem = new Menu({ name, half, full, image });
    await newItem.save();

    res.status(201).json({ status: true, message: "Item added successfully", item: newItem });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: false, message: err.message });
  }
};  

module.exports.loginUser = async (req, res) => {
  console.log("request ", req.body);
  const { email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({
        status: false,
        message: "User Not found",
      });
    }
    console.log("Input password:", password);
    console.log("Hashed password from DB:", existingUser.password);
    const passwordCheck = await bcrypt.compare(password, existingUser.password);
    if (!passwordCheck) {
      return res.status(400).json({
        status: false,
        message: "Enter correct password",
      });
    }

    const payload = {
      id: existingUser._id,
      email: existingUser.email,
      name: existingUser.name,
    };
    const token = jwt.sign(payload, process.env.jwtSecret, { expiresIn: "1d" });
    return res.status(200).json({
      status: true,
      data: existingUser,
      message: "Login successfully",
      token: token,
    });
  } catch (error) {
    console.log("catch error", error);
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

module.exports.getItems = async (req, res) => {
  try {
    const items = await Menu.find();
    console.log("items-------------------",items)

    res.status(200).json({
      status: true,
      message: "Items fetched successfully",
      items
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      status: false,
      message: err.message
    });
  }
};

