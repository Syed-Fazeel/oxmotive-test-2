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

const franchiseId = {
  franchiseId: Joi.string().length(24).required().messages({
    "string.base": errors.typeString,
    "string.length": errors.franchiseIdLength,
    "string.empty": errors.franchiseIdRequired,
    "any.required": errors.franchiseIdRequired,
  }),
}

const id = {
  id: Joi.string().length(24).required().messages({
    "string.base": errors.typeString,
    "string.length": errors.serviceIdLength,
    "string.empty": errors.serviceIdRequired,
    "any.required": errors.serviceIdRequired,
  }),
}

const service = {
  name: Joi.string().required().messages({
    "string.base": errors.typeString,
    "string.empty": errors.nameRequired,
    "any.required": errors.nameRequired,
  }),
  parentId: Joi.string().length(24).optional().allow("").messages({
    "string.base": errors.typeString,
    "string.length": errors.parentIdLength,
  }),
}

const schemas = {
  getAll: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      status: Joi.string()
        .allow("")
        .optional()
        .valid("active", "inactive")
        .messages({
          "string.base": errors.typeString,
          "any.only": errors.invalidStatus,
        }),
    })

    return joiError(Validation.validate(data))
  },
  getOne: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...id,
      status: Joi.string()
        .allow("")
        .optional()
        .valid("active", "inactive")
        .messages({
          "string.base": errors.typeString,
          "any.only": errors.invalidStatus,
        }),
    })

    return joiError(Validation.validate(data))
  },
  createOne: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...service,
    })

    return joiError(Validation.validate(data))
  },
  updateOne: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...id,
      ...service,
    })

    return joiError(Validation.validate(data))
  },
  updateStatus: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...id,
      status: Joi.string().valid("active", "inactive").required().messages({
        "string.base": errors.typeString,
        "any.only": errors.invalidStatus,
        "any.required": errors.statusRequired,
      }),
    })

    return joiError(Validation.validate(data))
  },
}

module.exports = schemas
