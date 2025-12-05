const ENV = process.env

const ObjectId = require("mongodb").ObjectID
const { errors } = require("../../../utils/texts")
const { CustomError } = require("../../../utils/customError")

const Model = require("../models")
const JobModel = require("../../jobs/models")
const OrganizationModel = require("../../organizations/models")
const FranchiseModel = require("../../organizations/models/franchise")

const checkCustomerExists = async (data) => {
  if (data.email) {
    const check = await Model.findOne({
      email: data.email,
      franchiseId: ObjectId(data.franchiseId),
      organizationId: ObjectId(data.organizationId),
    })
      .select("_id")
      .lean()

    if (check) throw new CustomError(errors.customerAlreadyExists, 400)
  }
}

module.exports.search = async (data) => {
  const limit = +ENV.LIMIT

  data.search = data.search || ""

  const query = {
    status: { $ne: "inactive" },
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
    $or: [
      { firstName: { $regex: data.search, $options: "i" } },
      { lastName: { $regex: data.search, $options: "i" } },
      { email: { $regex: data.search, $options: "i" } },
      { phone: { $regex: data.search, $options: "i" } },
    ],
  }

  const response = await Model.find(query)
    .sort({ createdAt: -1 })
    .limit(limit)
    .select("_id firstName lastName email phone address")
    .lean()

  return response
}

module.exports.getAll = async (data) => {
  data.page = +data.page || 1
  data.limit = +data.limit || +ENV.LIMIT

  const query = {
    status: { $ne: "inactive" },
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
  }

  if (data.status) query["status"] = data.status
  if (data.search) {
    query["$or"] = [
      { firstName: { $regex: data.search, $options: "i" } },
      { lastName: { $regex: data.search, $options: "i" } },
      { email: { $regex: data.search, $options: "i" } },
      { phone: { $regex: data.search, $options: "i" } },
    ]
  }

  let endDate = new Date()
  let startDate = new Date()

  if (data.startDate) startDate = new Date(data.startDate)
  if (data.endDate) endDate = new Date(data.endDate)

  if (data.startDate && data.endDate) {
    query["createdAt"] = {
      $gte: startDate,
      $lte: endDate,
    }
  } else if (data.startDate) {
    query["createdAt"] = {
      $gte: startDate,
    }
  } else if (data.endDate) {
    query["createdAt"] = {
      $lte: endDate,
    }
  }

  let sort = { createdAt: -1 }

  if (data?.sort === "name") {
    sort = { firstName: 1 }
  } else if (data?.sort === "jobs") {
    sort = { totalJobs: -1 }
  }

  const response = await Model.aggregate([
    { $match: query },
    {
      $lookup: {
        from: JobModel.collection.name,
        localField: "_id",
        foreignField: "customer",
        as: "totalJobs",
        pipeline: [
          {
            $count: "count",
          },
        ],
      },
    },
    {
      $lookup: {
        from: OrganizationModel.collection.name,
        localField: "organizationId",
        foreignField: "_id",
        as: "organization",
        pipeline: [
          {
            $project: {
              name: 1,
            },
          },
        ],
      },
    },
    {
      $unwind: "$organization",
    },
    {
      $lookup: {
        from: FranchiseModel.collection.name,
        localField: "franchiseId",
        foreignField: "_id",
        as: "franchise",
        pipeline: [
          {
            $project: {
              name: 1,
            },
          },
        ],
      },
    },
    {
      $unwind: "$franchise",
    },
    {
      $addFields: {
        totalJobs: { $ifNull: [{ $first: "$totalJobs.count" }, 0] },
      },
    },
    {
      $sort: sort,
    },
    {
      $skip: (data.page - 1) * data.limit,
    },
    {
      $limit: data.limit,
    },
  ])

  const totalData = await Model.find(query).countDocuments()

  return {
    page: data.page,
    limit: data.limit,
    totalData,
    totalPages: Math.ceil(totalData / data.limit),
    response,
  }
}

module.exports.getOne = async (data) => {
  let response = await Model.aggregate([
    {
      $match: {
        _id: ObjectId(data.id),
        franchiseId: ObjectId(data.franchiseId),
        organizationId: ObjectId(data.organizationId),
      },
    },
    {
      $lookup: {
        from: JobModel.collection.name,
        localField: "_id",
        foreignField: "customerId",
        as: "totalJobs",
      },
    },
    {
      $addFields: { totalJobs: { $size: "$totalJobs" } },
    },
  ])

  if (!response[0]) throw new CustomError(errors.notFound, 400)

  return response[0]
}

module.exports.createOne = async (data) => {
  // Check if the customer with email already exists
  await checkCustomerExists(data)

  const response = await Model.create(data)

  if (!response) throw new CustomError(errors.error, 400)
  return response
}

module.exports.updateOne = async (data) => {
  const response = await Model.findOneAndUpdate(
    {
      _id: ObjectId(data.id),
      franchiseId: ObjectId(data.franchiseId),
      organizationId: ObjectId(data.organizationId),
    },
    {
      $set: data,
    },
    { new: true }
  ).lean()

  if (!response) throw new CustomError(errors.notFound, 400)
  return response
}

module.exports.deleteOne = async (data) => {
  const response = await Model.findOneAndUpdate(
    {
      _id: ObjectId(data.id),
      franchiseId: ObjectId(data.franchiseId),
      organizationId: ObjectId(data.organizationId),
    },
    {
      $set: {
        status: "inactive",
      },
    },
    { new: true }
  ).lean()

  if (!response) throw new CustomError(errors.notFound, 400)
  return response
}
