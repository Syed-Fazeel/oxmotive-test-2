const router = require("express").Router()

const controller = require("../controllers")
const auth = require("../../../middlewares/auth")

router.get("/profile", auth(), controller.getProfile)
router.get("/organization/:organizationId/:franchiseId", auth(), controller.switchOrganization)

router.get("/email/:email", controller.checkEmail)
router.post("/email/:email", controller.verifyEmailRequest)

router.post("/recover", controller.recoverPasswordRequest)

router.post("/login", controller.login)
router.post("/register", controller.register)

router.get("/:token/check", controller.checkToken)
router.get("/:token/refresh", controller.refreshToken)
router.put("/:token/verify", controller.verifyEmail)
router.put("/:token/recover", controller.recoverPassword)

module.exports = router
