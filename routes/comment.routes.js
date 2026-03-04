const router = require("express").Router();
const controller = require("../controllers/comment.controller");

router.post("/", controller.bulkCreate);
router.patch("/:id", controller.updateComment);
router.post("/find-or-create", controller.findOrCreate);
router.get("/search", controller.search);
router.get("/newest/:postId", controller.newest);
router.get("/details/:id", controller.getCommentDetails);


module.exports = router;
