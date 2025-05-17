import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
  {
    facilityId: {
      type: String,
      required: true,
      ref: "Facility", // reference to Facility schema
    },
    residentId: {
      type: String,
      required: true,
      ref: "Resident", // if you have a Resident model
    },
    date: {
      type: Date,
      required: true,
    },
    durationInHours: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

const Reservation = mongoose.model("Reservation", reservationSchema);

export default Reservation;
