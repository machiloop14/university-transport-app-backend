const User = require("../model/user");
const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/sendEmail");
const { v4: uuidv4 } = require("uuid");
const jwt = require("jsonwebtoken");

const generateToken = (userId, fullName, email) => {
  return jwt.sign(
    { userId: userId, email: email, fullName: fullName },
    process.env.JWT_SECRET,
    { expiresIn: "3d" }
  );
};

exports.signUp = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;

    // Check if all fields are provided
    if (!fullName || !email | !password) {
      return next({ statusCode: 400, message: "All fields are required" });
    }

    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next({
        statusCode: 400,
        message: "A user with same email already exists",
      });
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

exports.verifyUser = async (req, res, next) => {
  try {
    const { token } = req.params;
    console.log(token);

    //find user with same verification token as one in link
    const user = await User.findOne({ verificationToken: token });

    //if no user verificationToken  matches token in link
    if (!user) {
      next({
        statusCode: 400,
        message: "Invalid or expired verification link",
      });
    }

    //if a matching user for verification token is found
    user.isVerified = true; //set the user to verified
    user.verificationToken = undefined; //reset the verification token to be undefined in db
    await user.save();

    res.status(200).send("Email verified successfully. You can now log in");
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    console.log(email, password);

    //check for empty fields
    if (!email || !password) {
      return next({ statusCode: 400, message: "All fields are required" });
    }

    //check for existing user
    const user = await User.findOne({ email });
    if (!user) {
      return next({
        statusCode: 400,
        message: "No registered user with such email",
      });
    }

    //check if password entered is correct
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return next({ statusCode: 400, message: "Wrong Password" });
    }

    //check if user is verified
    if (!user.isVerified) {
      return next({
        statusCode: 400,
        message: "Please verify your email before logging in",
      });
    }

    const authToken = generateToken(user._id, user.fullName, user.email);
    console.log(authToken);

    res.status(200).json({
      message: "Login successful",
      authToken: authToken,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};
