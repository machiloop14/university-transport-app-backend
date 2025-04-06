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

exports.getUserBookings = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const trips = await Trip.find({ user: userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Trips fetched successfully",
      trips,
    });
  } catch (error) {
    next(error);
  }
};
