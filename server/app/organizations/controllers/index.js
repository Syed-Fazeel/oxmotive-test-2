const { texts } = require("../../../utils/texts")
const { CustomResponse } = require("../../../utils/customResponse")

const Service = require("../services")
const Validations = require("../validations")

module.exports.getAll = async (req, res) => {
  const data = await Validations.getAll({
    userId: req.userId,
    ...req.query,
  })

  const response = await Service.getAll(data)
  res.status(200).json(CustomResponse(texts.organizations, response))
}

module.exports.getOne = async (req, res) => {
  const data = await Validations.checkOne({
    userId: req.userId,
    ...req.params,
  })

  const response = await Service.getOne(data)
  res.status(200).json(CustomResponse(texts.organizations, response))
}

module.exports.createOne = async (req, res) => {
  const data = await Validations.createOne({
    userId: req.userId,
    email: req.user.email,
    organizationId: req.organizationId,
    users: [{ userId: req.userId, role: "admin" }],
    ...req.body,
  })

  const response = await Service.createOne(data)
  res.status(200).json(CustomResponse(texts.organizations, response))
}

module.exports.deleteOne = async (req, res) => {
  const data = await Validations.checkOne({
    userId: req.userId,
    ...req.params,
  })

  const response = await Service.deleteOne(data)
  res.status(200).json(CustomResponse(texts.organizations, response))
}
