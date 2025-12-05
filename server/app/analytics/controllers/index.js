const { texts } = require("../../../utils/texts")
const { CustomResponse } = require("../../../utils/customResponse")

const Service = require("../services")
const Validations = require("../validations")

module.exports.getSummary = async (req, res) => {
  const data = await Validations.analytics({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
  })

  const response = await Service.getSummary(data)
  res.status(200).json(CustomResponse(texts.analytics, response))
}

module.exports.getJobs = async (req, res) => {
  const data = await Validations.analytics({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getJobs(data)
  res.status(200).json(CustomResponse(texts.analytics, response))
}

module.exports.getCustomers = async (req, res) => {
  const data = await Validations.analytics({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getCustomers(data)
  res.status(200).json(CustomResponse(texts.analytics, response))
}

module.exports.getChartsJobs = async (req, res) => {
  const data = await Validations.analytics({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getChartsJobs(data)
  res.status(200).json(CustomResponse(texts.jobAnalytics, response))
}

module.exports.getChartsServices = async (req, res) => {
  const data = await Validations.analytics({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getChartsServices(data)
  res.status(200).json(CustomResponse(texts.servicesAnalytics, response))
}

module.exports.getChartsCustomers = async (req, res) => {
  const data = await Validations.analytics({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getChartsCustomers(data)
  res.status(200).json(CustomResponse(texts.customersAnalytics, response))
}

module.exports.getChartsJobsStatus = async (req, res) => {
  const data = await Validations.analytics({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getChartsJobsStatus(data)
  res.status(200).json(CustomResponse(texts.jobStatusAnalytics, response))
}

module.exports.getChartsCustomersJobs = async (req, res) => {
  const data = await Validations.getChartsCustomersJobs({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getChartsCustomersJobs(data)
  res.status(200).json(CustomResponse(texts.customerJobsAnalytics, response))
}
