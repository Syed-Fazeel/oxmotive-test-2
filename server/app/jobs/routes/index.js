const router = require("express").Router()

const controller = require("../controllers")
const auth = require("../../../middlewares/auth")

router.put("/:id/status", auth(), controller.updateStatus)
router.post("/:id/invoice", auth(), controller.sendInvoice)
router.put("/:id/completion-date", auth(), controller.updateCompletionDate)

router.get("/:id", auth(), controller.getOne)
router.delete("/:id", auth(), controller.cancelOne)

router.get("/", auth(), controller.getAll)
router.post("/", auth(), controller.createOne)

module.exports = router
