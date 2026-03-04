const router = require("express").Router();
const controller = require("../controllers/post.controller");

router.post("/", controller.createPost);
router.delete("/:id", controller.deletePost);
router.get("/details", controller.postDetails);
router.get("/comment-count", controller.commentCount);

module.exports = router;
