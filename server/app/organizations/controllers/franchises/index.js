const { texts } = require("../../../../utils/texts")
const { CustomResponse } = require("../../../../utils/customResponse")

const Service = require("../../services/franchises")
const Validations = require("../../validations/franchises")

module.exports.getAll = async (req, res) => {
  const data = await Validations.getAll({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getAll(data)
  res.status(200).json(CustomResponse(texts.franchises, response))
}

module.exports.getOne = async (req, res) => {
  const data = await Validations.checkOne({
    userId: req.userId,
    organizationId: req.organizationId,
    ...req.params,
  })

  const response = await Service.getOne(data)
  res.status(200).json(CustomResponse(texts.franchises, response))
}

module.exports.createOne = async (req, res) => {
  const data = await Validations.createOne({
    ip: req.ip,
    userId: req.userId,
    email: req.user.email,
    organizationId: req.organizationId,
    users: [{ userId: req.userId, role: "admin" }],
    ...req.body,
  })

  const response = await Service.createOne(data)
  res.status(200).json(CustomResponse(texts.franchises, response))
}

module.exports.deleteOne = async (req, res) => {
  const data = await Validations.checkOne({
    userId: req.userId,
    organizationId: req.organizationId,
    ...req.params,
  })

  const response = await Service.deleteOne(data)
  res.status(200).json(CustomResponse(texts.franchises, response))
}

module.exports.getMetadata = async (req, res) => {
  const data = await Validations.getMetadata({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getMetadata(data)
  res.status(200).json(CustomResponse(texts.franchises, response))
}

module.exports.updateSettings = async (req, res) => {
  const data = await Validations.updateSettings({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.body,
  })

  const response = await Service.updateSettings(data)
  res.status(200).json(CustomResponse(texts.franchises, response))
}

module.exports.updateStatusTexts = async (req, res) => {
  const data = await Validations.updateStatusTexts({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.body,
  })

  const response = await Service.updateStatusTexts(data)
  res.status(200).json(CustomResponse(texts.franchises, response))
}

module.exports.updateLegalMessages = async (req, res) => {
  const data = await Validations.updateLegalMessages({
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
    ...req.body,
  })

  const response = await Service.updateLegalMessages(data)
  res.status(200).json(CustomResponse(texts.franchises, response))
}
