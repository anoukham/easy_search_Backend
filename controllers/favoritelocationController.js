const Favorite = require("../models/Favorite");
const FavoriteLocation = require("../models/FavoriteLocation");

/* ================= CREATE ================= */
exports.createFavoriteLocation = async (req, res) => {
  try {
    const { favoriteId, locationId } = req.body;

    const favoritelocation = await FavoriteLocation.create({
      favoriteId,
      locationId,
    });
    res.status(201).json(favoritelocation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET FOR USER ================= */
exports.getFavoriteLocation = async (req, res) => {
  try {
    const favorites = await Favorite.find({
      userId: req.user.id,
    });

    const favoriteIds = favorites.map((f) => f._id);

    const favoritelocations = await FavoriteLocation.find({
      favoriteId: { $in: favoriteIds },
    })
      .populate("favoriteId")
      .populate("locationId")
      .sort({ createdAt: -1 });

    res.json(favoritelocations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= DELETE ================= */
exports.deleteFavoriteLocation = async (req, res) => {
  try {
    const { favoriteId, locationId } = req.params;
    const userId = req.user.id;

    const favorite = await Favorite.findById(favoriteId);

    if (!favorite) {
      return res.status(404).json({ message: "Favorite not found" });
    }

    if (favorite.userId.toString() !== userId) {
      return res.status(403).json({ message: "No permission" });
    }

    const deleted = await FavoriteLocation.findOneAndDelete({
      favoriteId,
      locationId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Location not in this favorite" });
    }

    res.json({ message: "Removed from favorite" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
