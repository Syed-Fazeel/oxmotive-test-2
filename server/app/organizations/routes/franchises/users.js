const router = require("express").Router({ mergeParams: true })

const auth = require("../../../../middlewares/auth")
const controller = require("../../controllers/franchises/users")

router.put("/role/:id", auth("admin"), controller.updateUserRole)

router.get("/", auth("admin"), controller.getUsers)
router.put("/:id", auth("admin"), controller.updateUser)
router.delete("/:id", auth("admin"), controller.removeUser)

module.exports = router
