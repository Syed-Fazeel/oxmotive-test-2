const router = require("express").Router()

const controller = require("../controllers")
const auth = require("../../../middlewares/auth")

router.route("/:token").get(controller.checkInvite)
router.route("/:token").delete(controller.deleteOne)
router.route("/:token").put(controller.resendInvite)
router.route("/:token").post(controller.acceptInvite)

router.route("/").get(auth("admin"), controller.getAll)
router.route("/").post(auth("admin"), controller.createOne)

module.exports = router
