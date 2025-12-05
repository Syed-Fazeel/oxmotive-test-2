const Joi = require("joi")

const { errors } = require("../../../utils/texts")
const { joiError } = require("../../../utils/helpers")

const { ORG_ROLES } = require("../../../utils/constants")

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

const id = {
  id: Joi.string().length(24).required().messages({
    "string.base": errors.typeString,
    "string.length": errors.userIdLength,
    "string.empty": errors.userIdRequired,
    "any.required": errors.userIdRequired,
  }),
}

const schemas = {
  getUsers: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
    })

    return joiError(Validation.validate(data))
  },
  updateUser: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...id,
      firstName: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.firstNameRequired,
        "any.required": errors.firstNameRequired,
      }),
      lastName: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      email: Joi.string()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
          "string.email": errors.emailInvalid,
          "string.empty": errors.emailRequired,
          "any.required": errors.emailRequired,
        }),
      phone: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
    })

    return joiError(Validation.validate(data))
  },
  updateUserRole: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...id,
      role: Joi.string()
        .valid(...ORG_ROLES)
        .required()
        .messages({
          "any.only": errors.roleInvalid,
          "string.base": errors.roleInvalid,
          "string.empty": errors.roleRequired,
          "any.required": errors.roleRequired,
        }),
    })

    return joiError(Validation.validate(data))
  },
  removeUser: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...id,
    })

    return joiError(Validation.validate(data))
  },
}

module.exports = schemas
