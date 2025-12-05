const { texts } = require("../../../utils/texts")
const { CustomResponse } = require("../../../utils/customResponse")

const Service = require("../services")
const Validations = require("../validations")

module.exports.login = async (req, res) => {
  const data = await Validations.login({ ...req.body, ip: req.ip })

  const response = await Service.login(data)
  res.status(200).json(CustomResponse(texts.loginSuccess, response))
}

module.exports.register = async (req, res) => {
  const data = await Validations.register({ ...req.body, ip: req.ip })

  const response = await Service.register(data)
  res.status(200).json(CustomResponse(texts.userCreated, response))
}

module.exports.refreshToken = async (req, res) => {
  const data = await Validations.refreshToken({ ...req.params, ip: req.ip })

  const response = await Service.refreshToken(data)
  res.status(200).json(CustomResponse(texts.success, response))
}

module.exports.switchOrganization = async (req, res) => {
  const data = await Validations.switchOrganization({
    ip: req.ip,
    userId: req.userId,
    ...req.params,
  })

  const response = await Service.switchOrganization(data)
  res.status(200).json(CustomResponse(texts.success, response))
}

module.exports.getProfile = async (req, res) => {
  const data = await Validations.getProfile({
    ip: req.ip,
    userId: req.userId,
    franchiseId: req.franchiseId,
    organizationId: req.organizationId,
  })

  const response = await Service.getProfile(data)
  res.status(200).json(CustomResponse(texts.success, response))
}

module.exports.verifyEmailRequest = async (req, res) => {
  const data = await Validations.checkEmail(req.body)

  const response = await Service.verifyEmailRequest(data)
  res.status(200).json(CustomResponse(texts.emailVerificationSent, response))
}

module.exports.verifyEmail = async (req, res) => {
  const data = await Validations.checkToken(req.params)

  const response = await Service.verifyEmail(data)
  res.status(200).json(CustomResponse(texts.emailVerified, response))
}

module.exports.recoverPasswordRequest = async (req, res) => {
  const data = await Validations.checkEmail(req.body)

  const response = await Service.recoverPasswordRequest(data)
  res.status(200).json(CustomResponse(texts.passwordResetEmail, response))
}

module.exports.recoverPassword = async (req, res) => {
  const data = await Validations.recoverPassword({ ...req.params, ...req.body })

  const response = await Service.recoverPassword(data)
  res.status(200).json(CustomResponse(texts.passwordSuccess, response))
}

module.exports.checkEmail = async (req, res) => {
  const data = await Validations.checkEmail(req.params)

  const response = await Service.checkEmail(data)
  res.status(200).json(CustomResponse(texts.success, response))
}

module.exports.checkToken = async (req, res) => {
  const data = await Validations.checkToken(req.params)

  const response = await Service.checkToken(data)
  res.status(200).json(CustomResponse(texts.success, response))
}
