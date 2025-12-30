const express = require("express");
const router = express.Router();
const controller = require("../controllers/categoryController");
const auth = require("../middleware/auth")

router.post("/", auth, controller.createCategory);
router.get("/", auth, controller.getCategory);
router.put("/:id", auth, controller.updateCategory);
router.delete("/:id", auth, controller.deleteCategory)

module.exports = router;
