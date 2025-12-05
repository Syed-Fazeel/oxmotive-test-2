const Joi = require("joi")

const { errors } = require("../../../utils/texts")
const { joiError } = require("../../../utils/helpers")
const { JOB_STATUSES } = require("../../../utils/constants")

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
    "string.length": errors.jobIdLength,
    "string.empty": errors.jobIdRequired,
    "any.required": errors.jobIdRequired,
  }),
}

const job = {
  customer: {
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
  },
  customerSign: {
    key: Joi.string().allow("").required().messages({
      "string.base": errors.typeString,
      "string.empty": errors.signKeyRequired,
      "any.required": errors.signKeyRequired,
    }),
    bucket: Joi.string().allow("").required().messages({
      "string.base": errors.typeString,
      "string.empty": errors.signBucketRequired,
      "any.required": errors.signBucketRequired,
    }),
  },
  vehicle: Joi.object()
    .keys({
      vinNumber: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      vinNumberImage: Joi.object()
        .optional()
        .keys({
          key: Joi.string().required().allow("").messages({
            "string.base": errors.typeString,
            "string.empty": errors.imageKeyRequired,
            "any.required": errors.imageKeyRequired,
          }),
          bucket: Joi.string().required().allow("").messages({
            "string.base": errors.typeString,
            "string.empty": errors.imageBucketRequired,
            "any.required": errors.imageBucketRequired,
          }),
        })
        .messages({
          "object.base": errors.typeObject,
          "object.empty": errors.vehicleVinNumberImageRequired,
          "any.required": errors.vehicleVinNumberImageRequired,
        }),
      licenseNumber: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      licenseNumberImage: Joi.object()
        .optional()
        .keys({
          key: Joi.string().required().allow("").messages({
            "string.base": errors.typeString,
            "string.empty": errors.imageKeyRequired,
            "any.required": errors.imageKeyRequired,
          }),
          bucket: Joi.string().required().allow("").messages({
            "string.base": errors.typeString,
            "string.empty": errors.imageBucketRequired,
            "any.required": errors.imageBucketRequired,
          }),
        })
        .messages({
          "object.base": errors.typeObject,
          "object.empty": errors.vehicleLicenseNumberImageRequired,
          "any.required": errors.vehicleLicenseNumberImageRequired,
        }),
      color: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.vehicleColorRequired,
        "any.required": errors.vehicleColorRequired,
      }),
      make: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.vehicleMakeRequired,
        "any.required": errors.vehicleMakeRequired,
      }),
      model: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.vehicleModelRequired,
        "any.required": errors.vehicleModelRequired,
      }),
      year: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.vehicleYearRequired,
        "any.required": errors.vehicleYearRequired,
      }),
    })
    .messages({
      "object.base": errors.typeObject,
      "object.empty": errors.vehicleRequired,
      "any.required": errors.vehicleRequired,
    }),
  services: Joi.array()
    .min(1)
    .items(
      Joi.string().length(24).required().messages({
        "string.base": errors.typeString,
        "string.length": errors.serviceIdLength,
        "string.empty": errors.serviceIdRequired,
        "any.required": errors.serviceIdRequired,
      })
    )
    .messages({
      "array.min": errors.servicesMin,
      "array.base": errors.typeArray,
      "array.empty": errors.servicesRequired,
      "any.required": errors.servicesRequired,
    }),
  estimatedCompletionDate: Joi.date().required().messages({
    "string.base": errors.typeString,
    "date.min": errors.estimatedCompletionDateInvalid,
    "any.required": errors.estimatedCompletionDateRequired,
  }),
  paymentType: Joi.string().required().messages({
    "striconstants.base": errors.typeString,
    "any.required": errors.paymentTypeRequired,
  }),
  paymentAmount: Joi.number().precision(2).required().messages({
    "number.base": errors.typeNumber,
    "number.empty": errors.paymentAmountRequired,
    "any.required": errors.paymentAmountRequired,
  }),
  images: Joi.array()
    .min(1)
    .max(5)
    .items({
      key: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.imageKeyRequired,
        "any.required": errors.imageKeyRequired,
      }),
      bucket: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.imageBucketRequired,
        "any.required": errors.imageBucketRequired,
      }),
    })
    .messages({
      "array.min": errors.imagesMin,
      "array.max": errors.imagesMax,
      "array.base": errors.typeArray,
      "array.empty": errors.imagesRequired,
      "any.required": errors.imagesRequired,
    }),
  videos: Joi.array()
    .max(5)
    .items({
      key: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.videoKeyRequired,
        "any.required": errors.videoKeyRequired,
      }),
      bucket: Joi.string().required().messages({
        "string.base": errors.typeString,
        "string.empty": errors.videoBucketRequired,
        "any.required": errors.videoBucketRequired,
      }),
    })
    .messages({
      "array.max": errors.videosMax,
      "array.base": errors.typeArray,
      "array.empty": errors.videosRequired,
      "any.required": errors.videosRequired,
    }),
  description: Joi.string().optional().allow("").messages({
    "string.base": errors.typeString,
  }),
  createdAt: Joi.date().required().messages({
    "string.base": errors.typeString,
    "any.required": errors.createdAtRequired,
  }),
  notify: Joi.boolean().optional().default(true).messages({
    "boolean.base": errors.typeBoolean,
  }),
  invoice: Joi.boolean().optional().default(false).messages({
    "boolean.base": errors.typeBoolean,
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
        .valid(...JOB_STATUSES)
        .messages({
          "string.base": errors.typeString,
          "any.only": errors.invalidStatus,
        }),
      customer: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      service: Joi.string().optional().allow("").length(24).messages({
        "string.base": errors.typeString,
        "string.length": errors.serviceIdLength,
      }),
      page: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      limit: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      interval: Joi.string()
        .allow("")
        .optional()
        .valid("day", "week", "month", "year")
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
      sortBy: Joi.string().optional().allow("").messages({
        "string.base": errors.typeString,
      }),
      sortValue: Joi.string()
        .optional()
        .allow("")
        .valid("asc", "desc")
        .messages({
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
      ...job,
    })

    return joiError(Validation.validate(data))
  },
  sendInvoice: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...id,
    })

    return joiError(Validation.validate(data))
  },
  updateStatus: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...id,
      status: Joi.string()
        .required()
        .valid(...JOB_STATUSES)
        .messages({
          "string.base": errors.typeString,
          "any.only": errors.invalidJobStatus,
          "any.required": errors.statusRequired,
        }),
    })

    return joiError(Validation.validate(data))
  },
  updateCompletionDate: (data) => {
    const Validation = Joi.object().keys({
      ...userId,
      ...organizationId,
      ...franchiseId,
      ...id,
      estimatedCompletionDate: Joi.date().min(new Date()).required().messages({
        "string.base": errors.typeString,
        "date.min": errors.estimatedCompletionDateInvalid,
        "any.required": errors.estimatedCompletionDateRequired,
      }),
    })

    return joiError(Validation.validate(data))
  },
}

module.exports = schemas
