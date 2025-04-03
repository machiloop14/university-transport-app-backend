const User = require("../model/user");
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");

exports.signUp = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;

    // Check if all fields are provided
    if (!fullName || !email | !password) {
      const error = new Error("All fields must contain a value");
      error.statusCode = 400;
      return next(error);
    }

    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const error = new Error("A user with same email already exists");
      error.statusCode = 400;
      return next(error);
    }

    // Hash the password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Generate verification token
    const verificationToken = uuidv4();

    // Create a new user
    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      verificationToken,
      isVerified: false,
    });

    res.status(201).json({
      message: "User registered successfully",
    });
    //Generate verification link
    // const verificationLink = `${process.env.BASE_URL}/auth/verify/${verificationToken}`;
  } catch (error) {
    next(error);
  }
};
