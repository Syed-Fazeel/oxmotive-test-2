const { texts } = require("../../../utils/texts")
const { CustomResponse } = require("../../../utils/customResponse")

const Service = require("../services")
const Validations = require("../validations")

const isAdmin = (user) => {
  return user.role === "admin"
}

module.exports.getAll = async (req, res) => {
  const data = Validations.getAll({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  data.isAdmin = isAdmin(req.user)

  const response = await Service.getAll(data)
  res.status(200).json(CustomResponse(texts.jobs, response))
}

module.exports.getOne = async (req, res) => {
  const data = Validations.getOne({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.params,
  })

  data.isAdmin = isAdmin(req.user)

  const response = await Service.getOne(data)
  res.status(200).json(CustomResponse(texts.jobs, response))
}

module.exports.createOne = async (req, res) => {
  const data = Validations.createOne({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.body,
  })

  data.isAdmin = isAdmin(req.user)

  const response = await Service.createOne(data)
  res.status(200).json(CustomResponse(texts.jobs, response))
}

module.exports.cancelOne = async (req, res) => {
  const data = Validations.getOne({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.params,
  })

  data.isAdmin = isAdmin(req.user)

  const response = await Service.cancelOne(data)
  res.status(200).json(CustomResponse(texts.jobs, response))
}

module.exports.sendInvoice = async (req, res) => {
  const data = Validations.sendInvoice({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.params,
  })

  data.isAdmin = isAdmin(req.user)

  const response = await Service.sendInvoice(data)
  res.status(200).json(CustomResponse(texts.jobs, response))
}

module.exports.updateStatus = async (req, res) => {
  const data = Validations.updateStatus({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.params,
    ...req.body,
  })

  data.isAdmin = isAdmin(req.user)

  const response = await Service.updateStatus(data)
  res.status(200).json(CustomResponse(texts.jobs, response))
}

module.exports.updateCompletionDate = async (req, res) => {
  const data = Validations.updateCompletionDate({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.params,
    ...req.body,
  })

  data.isAdmin = isAdmin(req.user)

  const response = await Service.updateCompletionDate(data)
  res.status(200).json(CustomResponse(texts.jobs, response))
}
