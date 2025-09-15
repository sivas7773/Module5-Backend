const user = require("../model/UserModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs"); // for pwd hashing

//Register API

const registerAPI = async (req, res) => {
  const { username, email, password, role } = req.body;
  try {
    const existingUser = await user.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User account already exist" });
    }
    const hashedPwd = await bcrypt.hash(password, 10);
    const newUser = new user({ username, email, password: hashedPwd, role });
    await newUser.save();
    res.status(201).json({ message: "Registration success" });
  } catch (err) {
    console.log(err);
  }
};

const loginAPI = async (req, res) => {
  const { email, password } = req.body;
  try {
    const existingUser = await user.findOne({ email });
    if (!existingUser) {
      return res
        .status(404)
        .json({ message: "User account not found,Please register" });
    }

    const passwordMatch = await bcrypt.compare(password, existingUser.password);
    if (!passwordMatch) {
      return res.status(400).json("Password missmatch");
    }

    const token = jwt.sign(
      {
        userId: existingUser._id,
        username: existingUser.username,
        email: existingUser.email,
        role: existingUser.role,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "24h" }
    );
    res.status(200).json({ message: "Login Success", token });
  } catch (err) {
    console.log(err);
  }
};

module.exports = { registerAPI ,loginAPI};
