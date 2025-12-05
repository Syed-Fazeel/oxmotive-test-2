const Joi = require("joi")

const { errors } = require("../../../utils/texts")
const { joiError } = require("../../../utils/helpers")

const userId = {
  userId: Joi.string().length(24).required().messages({
    "string.base": errors.typeString,
    "string.length": errors.userIdLength,
    "string.empty": errors.userIdRequired,
    "any.required": errors.userIdRequired,
  }),
}

const organizationId = {
  organizationId: Joi.string().length(24).required().messages({
    "string.base": errors.typeString,
    "string.length": errors.organizationIdLength,
    "string.empty": errors.organizationIdRequired,
    "any.required": errors.organizationIdRequired,
  }),
}

const schemas = {
  getUploadUrl: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      fileType: Joi.string().valid("image", "video").required().messages({
        "string.base": errors.typeString,
        "any.only": errors.fileTypeInvalid,
        "string.empty": errors.fileTypeRequired,
        "any.required": errors.fileTypeRequired,
      }),
      mimeType: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.mimeTypeRequired,
        "any.required": errors.mimeTypeRequired,
      }),
      folder: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      expiration: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      // mimeType: Joi.string()
      //   .when("fileType", {
      //     is: "image",
      //     then: Joi.string()
      //       .valid("image/png", "image/jpg", "image/jpeg")
      //       .messages({
      //         "any.only": errors.imageMimeTypeInvalid,
      //       }),
      //     otherwise: Joi.string().valid("video/mp4").messages({
      //       "any.only": errors.videoMimeTypeInvalid,
      //     }),
      //   })
      //   .required()
      //   .messages({
      //     "string.base": errors.typeString,
      //     "string.empty": errors.mimeTypeRequired,
      //     "any.required": errors.mimeTypeRequired,
      //   }),
    })

    return joiError(Validation.validate(data))
  },
}

module.exports = schemas
