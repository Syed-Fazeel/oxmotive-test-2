const { texts } = require("../../../utils/texts")
const { CustomResponse } = require("../../../utils/customResponse")

const Service = require("../services/users")
const Validations = require("../validations/users")

module.exports.getUsers = async (req, res) => {
  const data = await Validations.getUsers({
    userId: req.userId,
    organizationId: req.organizationId,
  })

  const response = await Service.getUsers(data)
  res.status(200).json(CustomResponse(texts.users, response))
}

module.exports.updateUser = async (req, res) => {
  const data = await Validations.updateUser({
    userId: req.userId,
    organizationId: req.organizationId,
    ...req.body,
    ...req.params,
  })

  const response = await Service.updateUser(data)
  res.status(200).json(CustomResponse(texts.users, response))
}

module.exports.updateUserRole = async (req, res) => {
  const data = await Validations.updateUserRole({
    userId: req.userId,
    organizationId: req.organizationId,
    ...req.body,
    ...req.params,
  })

  const response = await Service.updateUserRole(data)
  res.status(200).json(CustomResponse(texts.users, response))
}

module.exports.removeUser = async (req, res) => {
  const data = await Validations.removeUser({
    userId: req.userId,
    organizationId: req.organizationId,
    ...req.params,
  })

  const response = await Service.removeUser(data)
  res.status(200).json(CustomResponse(texts.userDeleted, response))
}
