const express = require("express");
const tripController = require("../controllers/trip");
const isAuth = require("../middlewares/isAuth");
const {
  validateBooking,
  handleValidationErrors,
} = require("../middlewares/validator");
const router = express.Router();

router.post(
  "/book",
  validateBooking,
  handleValidationErrors,
  isAuth,
  tripController.bookTrip
);

router.get("/bookings", isAuth, tripController.getUserBookings);

module.exports = router;
