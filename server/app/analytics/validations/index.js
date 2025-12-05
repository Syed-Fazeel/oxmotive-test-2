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

const analytics = {
  interval: Joi.string()
    .allow("")
    .optional()
    .valid("day", "week", "month", "year")
    .default("month")
    .messages({
      "string.base": errors.typeString,
      "any.only": errors.invalidInterval,
    }),
  startDate: Joi.date().optional().allow("").messages({
    "string.base": errors.typeString,
  }),
  endDate: Joi.date().optional().allow("").messages({
    "string.base": errors.typeString,
  }),
}

const schemas = {
  getSummary: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...analytics,
    })

    return joiError(Validation.validate(data))
  },
  analytics: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...analytics,
    })

    return joiError(Validation.validate(data))
  },
  getChartsCustomersJobs: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...analytics,
      page: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      limit: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
    })

    return joiError(Validation.validate(data))
  },
}

module.exports = schemas
