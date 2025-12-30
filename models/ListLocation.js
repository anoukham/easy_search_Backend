const mongoose = require("mongoose");

const ListLocationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    category: String,
    locationDetail: String,
    datetimeOpen: String,
    phone1: String,
    phone2: String,
    position: {
      lat: Number,
      lng: Number,
    },
    type: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    confirmTime: Date,
    userIdcreate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ListLocation", ListLocationSchema);
