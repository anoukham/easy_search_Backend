const mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema(
  {
    icon: {
      type: String,
      default: "null",
    },

    name: {
      type: String,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Favorite", FavoriteSchema);
