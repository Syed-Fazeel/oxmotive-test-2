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
    "string.length": errors.customerIdLength,
    "string.empty": errors.customerIdRequired,
    "any.required": errors.customerIdRequired,
  }),
}

const customer = {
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
    .optional()
    .allow("")
    .messages({
      "string.email": errors.emailInvalid,
    }),
  phone: Joi.string().optional().allow("").messages({
    "string.base": errors.typeString,
  }),
}

const schemas = {
  search: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      search: Joi.string().allow("").optional().messages({
        "string.base": errors.typeString,
      }),
    })

    return joiError(Validation.validate(data))
  },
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
      search: Joi.string().allow("").optional().messages({
        "string.base": errors.typeString,
      }),
      sort: Joi.string().allow("").optional().messages({
        "string.base": errors.typeString,
      }),
      page: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      limit: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      startDate: Joi.date().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      endDate: Joi.date().optional().allow("").messages({
        "string.base": errors.typeString,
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
    })

    return joiError(Validation.validate(data))
  },
  createOne: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...customer,
    })

    return joiError(Validation.validate(data))
  },
  updateOne: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...id,
      ...customer,
    })

    return joiError(Validation.validate(data))
  },
}

module.exports = schemas
