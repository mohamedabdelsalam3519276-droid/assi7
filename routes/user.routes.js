const router = require("express").Router();
const controller = require("../controllers/user.controller");

router.post("/signup", controller.signup);
router.put("/:id", controller.upsertUser);
router.get("/by-email", controller.getByEmail);
router.get("/:id", controller.getById);

module.exports = router;
