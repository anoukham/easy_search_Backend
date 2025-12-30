const express = require("express");
const router = express.Router();
const controller = require("../controllers/listlocationController");
const auth = require("../middleware/auth");

router.post("/", auth, controller.createListLocation);
router.get("/all", auth, controller.getListLocationAll);
router.get("/byuser", auth, controller.getListLocationUser);
router.put("/:id",auth,  controller.updateListLocation);
router.delete("/:id", auth, controller.deleteListLocation);

module.exports = router;
