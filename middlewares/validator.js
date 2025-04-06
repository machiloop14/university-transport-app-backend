const { body, validationResult } = require("express-validator");
const User = require("../model/user");

exports.validateSignup = [
  body("fullName").notEmpty().withMessage("Full name is required"),
  body("email")
    .isEmail()
    .withMessage("A valid email is required")
    .custom(async (email) => {
      const existingUser = await User.findOne({ email });

      if (existingUser) {
        throw new Error("Email is already in use");
      }
    }),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Length must be at least 8 characters"),
];

exports.validateLogin = [
  body("email")
    .isEmail()
    .withMessage("A valid email is required")
    .custom(async (email) => {
      const existingUser = await User.findOne({ email });

      if (!existingUser) {
        throw new Error("No registered user with such email");
      }
    }),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Length must be at least 8 characters"),
];

exports.validateBooking = [
  body("currentLocation")
    .notEmpty()
    .withMessage("Enter a valid current location")
    .bail()
    .isString()
    .withMessage("Enter a valid current location"),
  body("destination")
    .notEmpty()
    .withMessage("Enter a valid destination")
    .bail()
    .isString()
    .withMessage("Enter a valid destination"),
  body("distance")
    .notEmpty()
    .withMessage("Enter a valid distance")
    .bail()
    .isNumeric()
    .withMessage("Enter a valid distance"),
  body("price")
    .notEmpty()
    .withMessage("Enter a valid price")
    .bail()
    .isNumeric()
    .withMessage("Enter a valid price"),
];

exports.handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  console.log(errors);

  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));

    console.log(formattedErrors);

    return next({
      statuscode: 400,
      message: "Validation failed",
      errors: formattedErrors,
    });
  }

  next();
};
