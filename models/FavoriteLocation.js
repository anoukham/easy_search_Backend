const mongoose = require("mongoose");

const FavoriteLocationSchema = new mongoose.Schema(
  {
    favoriteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Favorite",
      required: true,
    },
    locationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ListLocation",
      required: true,
    },
  },
  { timestamps: true }
);

FavoriteLocationSchema.index(
  { favoriteId: 1, locationId: 1 },
  { unique: true }
);

module.exports = mongoose.model("FavoriteLocation", FavoriteLocationSchema);
