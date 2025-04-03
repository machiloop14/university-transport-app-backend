const User = require("../model/user");
const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/sendEmail");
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

    // Generate verification link
    const verificationLink = `${process.env.BASE_URL}/auth/verify/${verificationToken}`;

    //verification mail message
    const message = `
    <h1>Verify your email</h1>
    <p>click the link to verify your registration on our platform: </p>
    <a href="${verificationLink}" target="_blank">Verify Email</a>
    `;

    //send email
    await sendEmail(email, "Verify Email", message);

    //send successful registration response
    res.status(201).json({
      message:
        "User registered successfully.Please check your email to verify your account",
    });
  } catch (error) {
    next(error);
  }
};
