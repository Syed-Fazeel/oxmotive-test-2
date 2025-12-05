const router = require("express").Router()

const controller = require("../controllers")
const auth = require("../../../middlewares/auth")

router.get("/summary", auth(), controller.getSummary)

router.get("/jobs", auth(), controller.getJobs)
router.get("/customers", auth(), controller.getCustomers)

router.get("/charts/jobs", auth(), controller.getChartsJobs)
router.get("/charts/services", auth(), controller.getChartsServices)
router.get("/charts/customers", auth(), controller.getChartsCustomers)
router.get("/charts/jobs-status", auth(), controller.getChartsJobsStatus)
router.get("/charts/customers-jobs", auth(), controller.getChartsCustomersJobs)

module.exports = router
