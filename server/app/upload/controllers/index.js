const { texts } = require("../../../utils/texts")
const { CustomResponse } = require("../../../utils/customResponse")

const Service = require("../services")
const Validations = require("../validations")

module.exports.upload = async (req, res) => {
  const response = {
    image: req.body.image,
  }

  res.status(200).json(CustomResponse(texts.success, response))
}

module.exports.getUploadUrl = async (req, res) => {
  const data = await Validations.getUploadUrl({
    userId: req.userId,
    organizationId: req.organizationId,
    ...req.query,
  })

  const response = await Service.getUploadUrl(data)
  res.status(200).json(CustomResponse(texts.success, response))
}
