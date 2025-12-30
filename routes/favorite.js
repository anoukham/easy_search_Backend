const express = require("express");
const router = express.Router();
const controller = require("../controllers/favoriteController");
const auth = require("../middleware/auth");

router.post("/", auth, controller.createFavorite);
router.get("/", auth, controller.getFavorite);
router.put("/:id", auth, controller.updateFavorite);
router.delete("/:id", auth, controller.deleteFavorite);

module.exports = router;
