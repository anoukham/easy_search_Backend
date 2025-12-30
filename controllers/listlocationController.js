const Favorite = require("../models/Favorite");
const ListLocation = require("../models/ListLocation");

/* ================= CREATE ================= */
exports.createListLocation = async (req, res) => {
  try {
    const {
      name,
      category,
      locationDetail,
      datetimeOpen,
      phone1,
      phone2,
      position,
      type,
    } = req.body;

    const listlocation = await ListLocation.create({
      name,
      category,
      locationDetail,
      datetimeOpen,
      phone1,
      phone2,
      position,
      type,
      userIdcreate: req.user.id,
    });
    res.status(201).json(listlocation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET ALL ================= */
exports.getListLocationAll = async (req, res) => {
  try {
    const listlocations = await ListLocation.find();
    res.json(listlocations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET FOR USER ================= */
exports.getListLocationUser = async (req, res) => {
  try {
    const listlocations = await ListLocation.find({
      userIdcreate: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(listlocations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= UPDATE ================= */
exports.updateListLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      category,
      locationDetail,
      datetimeOpen,
      phone1,
      phone2,
      position,
      type,
      confirmTime,
    } = req.body;

    let query = { _id: id };

    if (req.user.role !== "admin") {
      query.userIdcreate = req.user.id;
    }

    const updated = await ListLocation.findOneAndUpdate(
      query,
      {
        name,
        category,
        locationDetail,
        datetimeOpen,
        phone1,
        phone2,
        position,
        ...(req.user.role === "admin" ? { type, confirmTime } : {}), 
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "ListLocation not found or you don't have permission" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= DELETE ================= */

exports.deleteListLocation = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can delete" })
    }

    const deleted = await ListLocation.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "ListLocation not found" });
    }
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
