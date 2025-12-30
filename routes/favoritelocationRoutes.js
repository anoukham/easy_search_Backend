const express = require("express");
const router = express.Router();
const controller = require("../controllers/favoritelocationController");
const auth = require("../middleware/auth");

router.post("/", auth, controller.createFavoriteLocation);
router.get("/", auth, controller.getFavoriteLocation);
router.delete("/:favoriteId/:locationId", auth, controller.deleteFavoriteLocation);

module.exports = router;
