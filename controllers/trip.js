const Trip = require("../model/trip");

exports.bookTrip = async (req, res, next) => {
  try {
    const { currentLocation, destination, distance, price } = req.body;
    console.log("hello");

    const trip = await Trip.create({
      user: req.user._id,
      currentLocation,
      destination,
      distance,
      price,
    });

    res.status(201).json({
      message: "Trip booked successfully",
      trip: trip,
    });
  } catch (error) {
    next(error);
  }
};
