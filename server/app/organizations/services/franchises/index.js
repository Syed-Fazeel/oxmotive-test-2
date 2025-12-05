const { ObjectId } = require("mongodb")

const Model = require("../../models/franchise")
const MetadataModel = require("../../models/metadata")
const VehicleModel = require("../../../vehicles/models")

const Auth = require("../../../auth/services")
const Services = require("../../../services/services")
const Vehicles = require("../../../vehicles/services")

const { errors } = require("../../../../utils/texts")
const { CustomError } = require("../../../../utils/customError")
const {
  titleCase,
  convertUnderscoreToWords,
} = require("../../../../utils/helpers")
const {
  COLORS,
  ORG_ROLES,
  JOB_STATUSES,
  PAYMENT_TYPES,
} = require("../../../../utils/constants")

const ENV = process.env
const VEHICLES = require("../../../../config/populateDB/vehicles.json")

const populateOrgVehicles = async ({ organizationId, franchiseId }) => {
  const vehicles = []

  VEHICLES.map((vehicle) => {
    let vehicleId = ObjectId()

    vehicles.push({ ...vehicle, _id: vehicleId, organizationId, franchiseId })

    if (Array.isArray(vehicle.subVehicles) && vehicle.subVehicles.length > 0) {
      vehicle.subVehicles.map((sub) =>
        vehicles.push({
          ...sub,
          franchiseId,
          organizationId,
          parentId: vehicleId,
        })
      )
    }
  })

  // Create organization vehicles
  await VehicleModel.insertMany(vehicles)
}

const checkName = async (data) => {
  const result = await Model.findOne({
    organizationId: data.organizationId,
    name: data.name,
  }).lean()

  if (result) throw new CustomError(errors.organizationNameExists, 400)
}

module.exports.getAll = async (data) => {
  let query = {
    status: { $ne: "inactive" },
    organizationId: ObjectId(data.organizationId),
  }

  if (data.status) query["status"] = data.status

  const result = await Model.aggregate([
    {
      $match: query,
    },
    {
      $addFields: {
        role: {
          $first: {
            $filter: {
              input: "$users",
              as: "user",
              cond: {
                $eq: ["$$user.userId", ObjectId(data.userId)],
              },
            },
          },
        },
      },
    },
    {
      $addFields: {
        role: "$role.role",
      },
    },
    {
      $project: {
        users: 0,
      },
    },
  ])

  return result
}

module.exports.getOne = async (data) => {
  const result = await Model.aggregate([
    {
      $match: {
        _id: ObjectId(data.franchiseId),
        organizationId: ObjectId(data.organizationId),
      },
    },
    {
      $addFields: {
        role: {
          $first: {
            $filter: {
              input: "$users",
              as: "user",
              cond: {
                $eq: ["$$user.userId", ObjectId(data.userId)],
              },
            },
          },
        },
      },
    },
    {
      $addFields: {
        role: "$role.role",
      },
    },
    {
      $project: {
        users: 0,
      },
    },
  ])

  return result[0]
}

module.exports.createOne = async (data) => {
  await checkName(data)

  const result = await Model.create(data)

  if (!result) throw new CustomError(errors.error, 400)

  // Populate org vehicles
  await populateOrgVehicles({
    franchiseId: result._id,
    organizationId: data.organizationId,
  })

  const response = await Auth.getProfile({
    ip: data.ip,
    userId: data.userId,
    organizationId: data.organizationId,
  })

  return response
}

module.exports.deleteOne = async (data) => {
  const result = await Model.findByIdAndUpdate(
    {
      _id: ObjectId(data.franchiseId),
      organizationId: ObjectId(data.organizationId),
    },
    { $set: { status: "inactive" } },
    { new: true }
  ).lean()

  if (!result) throw new CustomError(errors.error, 400)
}

module.exports.deleteOrgOnes = async (data) => {
  await Model.updateMany(
    { organizationId: ObjectId(data.organizationId) },
    { $set: { status: "inactive" } },
    { new: true }
  )
    .select("-users")
    .lean()
}

module.exports.getMetadata = async (data) => {
  let metadata = await MetadataModel.findOne({
    franchiseId: data.franchiseId,
    organizationId: data.organizationId,
  }).lean()

  if (!metadata) {
    metadata = await MetadataModel.create({
      franchiseId: data.franchiseId,
      organizationId: data.organizationId,
      statusTexts: JOB_STATUSES.map((status) => ({
        status: status,
        text: "",
      })),
    })
  }

  let response = {}

  if (!data.filter || data.filter.includes("legalMessages")) {
    response.reviewMessage = metadata.reviewMessage
    response.jobInvoiceNote = metadata.jobInvoiceNote
    response.feedbackMessage = metadata.feedbackMessage
    response.promotionalMessage = metadata.promotionalMessage
    response.sendMessages = metadata.sendMessages === true ? true : false
  }
  if (!data.filter || data.filter.includes("orgRoles")) {
    response.orgRoles = ORG_ROLES.map((status) => ({
      label: titleCase(status),
      value: status,
    }))
  }
  if (!data.filter || data.filter.includes("statusTexts")) {
    const { statusTexts } = metadata
    response.statusTexts = statusTexts
  }
  if (!data.filter || data.filter.includes("services")) {
    const services = await Services.getAll(data)
    response.services = services
  }
  if (!data.filter || data.filter.includes("vehicles")) {
    const vehicles = await Vehicles.getAll(data)
    response.vehicles = vehicles
  }
  if (!data.filter || data.filter.includes("statuses")) {
    response.statuses = JOB_STATUSES.map((status) => ({
      label: convertUnderscoreToWords(status),
      value: status,
    }))
  }
  if (!data.filter || data.filter.includes("PAYMENT_TYPES")) {
    response.PAYMENT_TYPES = PAYMENT_TYPES.map((status) => ({
      label: convertUnderscoreToWords(status),
      value: status,
    }))
  }
  if (!data.filter || data.filter.includes("COLORS")) {
    response.COLORS = COLORS.map((c) => ({
      label: convertUnderscoreToWords(c),
      value: c,
    }))
  }

  response.termsOfUse = ENV.TERMS_OF_USE
  response.privacyPolicy = ENV.PRIVACY_POLICY

  return response
}

module.exports.updateSettings = async (data) => {
  const res = await MetadataModel.findOneAndUpdate(
    {
      franchiseId: data.franchiseId,
      organizationId: data.organizationId,
    },
    { $set: { sendMessages: data.sendMessages } },
    { new: true, upsert: true }
  )
    .select("sendMessages")
    .lean()

  const metadata = await this.getMetadata(data)
  return metadata
}

module.exports.updateStatusTexts = async (data) => {
  await MetadataModel.findOneAndUpdate(
    {
      franchiseId: data.franchiseId,
      organizationId: data.organizationId,
    },
    { $set: { statusTexts: data.statusTexts } },
    { new: true, upsert: true }
  )
    .select("statusTexts")
    .lean()

  const metadata = await this.getMetadata(data)
  return metadata
}

module.exports.updateLegalMessages = async (data) => {
  await MetadataModel.findOneAndUpdate(
    {
      franchiseId: data.franchiseId,
      organizationId: data.organizationId,
    },
    { $set: data },
    { new: true, upsert: true }
  )
    .select("reviewMessage feedbackMessage promotionalMessage jobInvoiceNote")
    .lean()

  const metadata = await this.getMetadata(data)
  return metadata
}
