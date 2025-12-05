const router = require("express").Router()

const controller = require("../controllers")
const auth = require("../../../middlewares/auth")

const users = require("./users")
const franchises = require("./franchises")

router.use("/users", users)
router.use("/franchises", franchises)

router.get("/:organizationId", auth(), controller.getOne)
router.delete("/:organizationId", auth("admin"), controller.deleteOne)

router.get("/", auth(), controller.getAll)
router.post("/", auth(), controller.createOne)

module.exports = router
