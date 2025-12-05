const router = require("express").Router({ mergeParams: true })

const auth = require("../../../../middlewares/auth")
const controller = require("../../controllers/franchises")

const users = require("./users")

router.use("/users", users)

router.get("/metadata", auth(), controller.getMetadata)
router.put("/settings", auth("admin"), controller.updateSettings)
router.put("/status-texts", auth("admin"), controller.updateStatusTexts)
router.put("/legal-messages", auth("admin"), controller.updateLegalMessages)

router.get("/:franchiseId", auth("admin"), controller.getOne)
router.delete("/:franchiseId", auth("admin"), controller.deleteOne)

router.get("/", auth("admin"), controller.getAll)
router.post("/", auth("admin"), controller.createOne)

module.exports = router
