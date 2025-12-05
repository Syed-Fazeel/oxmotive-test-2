const Joi = require("joi")

const { errors } = require("../../../../utils/texts")
const { joiError } = require("../../../../utils/helpers")
const { JOB_STATUSES } = require("../../../../utils/constants")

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
      ip: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.ipRequired,
        "any.required": errors.ipRequired,
      }),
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
      ...franchiseId,
    })

    return joiError(Validation.validate(data))
  },
  getMetadata: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      filter: Joi.string().optional().allow("").default("").messages({
        "string.base": errors.typeString,
      }),
    })

    return joiError(Validation.validate(data))
  },
  updateSettings: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      sendMessages: Joi.boolean().required().messages({
        "boolean.base": errors.typeBoolean,
        "any.required": errors.sendMessagesRequired,
      }),
    })

    return joiError(Validation.validate(data))
  },
  updateStatusTexts: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      statusTexts: Joi.array()
        .required()
        .items({
          status: Joi.string()
            .valid(...JOB_STATUSES)
            .required()
            .messages({
              "string.base": errors.typeString,
              "any.only": errors.invalidJobStatus,
              "string.empty": errors.statusRequired,
              "any.required": errors.statusRequired,
            }),
          text: Joi.string().required().allow("").messages({
            "string.base": errors.typeString,
            "string.empty": errors.textRequired,
            "any.required": errors.textRequired,
          }),
        })
        .messages({
          "array.base": errors.typeArray,
          "any.required": errors.statusRequired,
        }),
    })

    return joiError(Validation.validate(data))
  },
  updateLegalMessages: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      reviewMessage: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.reviewMessageRequired,
        "any.required": errors.reviewMessageRequired,
      }),
      jobInvoiceNote: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.jobInvoiceNoteRequired,
        "any.required": errors.jobInvoiceNoteRequired,
      }),
      feedbackMessage: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.feedbackMessageRequired,
        "any.required": errors.feedbackMessageRequired,
      }),
      promotionalMessage: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.promotionalMessageRequired,
        "any.required": errors.promotionalMessageRequired,
      }),
    })

    return joiError(Validation.validate(data))
  },
}

module.exports = schemas
