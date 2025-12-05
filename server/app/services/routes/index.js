const router = require("express").Router()

const controller = require("../controllers")
const auth = require("../../../middlewares/auth")

router.put("/status/:id", auth(), controller.updateStatus)

router.get("/", auth(), controller.getAll)
router.post("/", auth(), controller.createOne)
router.get("/:id", auth(), controller.getOne)
router.put("/:id", auth(), controller.updateOne)
router.delete("/:id", auth(), controller.deleteOne)

module.exports = router
