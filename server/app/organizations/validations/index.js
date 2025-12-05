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
  getAll: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      status: Joi.string().optional().allow(""),
    })

    return joiError(Validation.validate(data))
  },
  createOne: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      name: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.nameRequired,
        "any.required": errors.nameRequired,
      }),
      email: Joi.string()
        .trim()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
          "string.email": errors.emailInvalid,
          "string.empty": errors.emailRequired,
          "any.required": errors.emailRequired,
        }),
      users: Joi.array().items(
        Joi.object().keys({
          userId: Joi.string().length(24).required().messages({
            "string.base": errors.typeString,
            "string.length": errors.userIdLength,
            "string.empty": errors.userIdRequired,
            "any.required": errors.userIdRequired,
          }),
          role: Joi.string().required().messages({
            "string.base": errors.typeString,
            "string.empty": errors.roleRequired,
            "any.required": errors.roleRequired,
          }),
        })
      ),
    })

    return joiError(Validation.validate(data))
  },
  checkOne: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
    })

    return joiError(Validation.validate(data))
  },
}

module.exports = schemas
