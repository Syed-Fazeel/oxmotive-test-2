const { texts } = require("../../../utils/texts")
const { CustomResponse } = require("../../../utils/customResponse")

const Service = require("../services")
const Validations = require("../validations")

module.exports.getAll = async (req, res) => {
  const data = await Validations.getAll({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getAll(data)
  res.status(200).json(CustomResponse(texts.services, response))
}

module.exports.getOne = async (req, res) => {
  const data = await Validations.getOne({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.params,
    ...req.query,
  })

  const response = await Service.getOne(data)
  res.status(200).json(CustomResponse(texts.services, response))
}

module.exports.createOne = async (req, res) => {
  const data = await Validations.createOne({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.body,
  })

  const response = await Service.createOne(data)
  res.status(200).json(CustomResponse(texts.services, response))
}

module.exports.updateOne = async (req, res) => {
  const data = await Validations.updateOne({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.params,
    ...req.body,
  })

  const response = await Service.updateOne(data)
  res.status(200).json(CustomResponse(texts.services, response))
}

module.exports.updateStatus = async (req, res) => {
  const data = await Validations.updateStatus({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.params,
    ...req.body,
  })

  const response = await Service.updateStatus(data)
  res.status(200).json(CustomResponse(texts.services, response))
}

module.exports.deleteOne = async (req, res) => {
  const data = await Validations.getOne({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.params,
  })

  const response = await Service.deleteOne(data)
  res.status(200).json(CustomResponse(texts.services, response))
}
