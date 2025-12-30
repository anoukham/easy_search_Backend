const Favorite = require("../models/Favorite");
const FavoriteLocation = require("../models/FavoriteLocation")

/* ================= CREATE ================= */
exports.createFavorite = async (req, res) => {
  try {
    const { name, icon } = req.body;

    const favorite = await Favorite.create({
      icon: icon || "null",
      name,
      userId: req.user.id,
    });
    res.status(201).json(favorite);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET ================= */
exports.getFavorite = async (req, res) => {
  try {
    const favorite = await Favorite.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(favorite);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= UPDATE ================= */
exports.updateFavorite = async (req, res) => {
  try {
    const { id } = req.params;
    const { icon, name } = req.body;

    const updated = await Favorite.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { icon, name },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Favorite not found" });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= DELETE ================= */
exports.deleteFavorite = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Favorite.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!deleted) {
      return res.status(401).json({ message: "Favorite not found" });
    }

    await FavoriteLocation.deleteMany({ favoriteId: id })

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
