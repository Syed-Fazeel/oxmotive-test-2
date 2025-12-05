const ObjectId = require("mongodb").ObjectID
const { errors } = require("../../../utils/texts")
const { CustomError } = require("../../../utils/customError")

const Model = require("../models")
const JobsModel = require("../../jobs/models")

module.exports.getAll = async (data) => {
  const query = {
    parentId: null,
    status: { $ne: "inactive" },
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
  }

  if (data.status) query["status"] = data.status

  const response = await Model.aggregate([
    { $match: query },
    {
      $lookup: {
        from: Model.collection.name,
        localField: "_id",
        foreignField: "parentId",
        as: "subServices",
        pipeline: [
          {
            $match: { status: query["status"] },
          },
        ],
      },
    },
  ])

  return response
}

module.exports.getOne = async (data) => {
  const response = await Model.aggregate([
    {
      $match: {
        _id: ObjectId(data.id),
        franchiseId: ObjectId(data.franchiseId),
        organizationId: ObjectId(data.organizationId),
      },
    },
    {
      $lookup: {
        from: Model.collection.name,
        localField: "_id",
        foreignField: "parentId",
        as: "subServices",
        pipeline: [
          {
            $match: { status: data.status || { $ne: "inactive" } },
          },
        ],
      },
    },
  ])

  if (!response[0]) throw new CustomError(errors.notFound, 400)

  return response[0]
}

module.exports.createOne = async (data) => {
  if (!data.parentId) delete data.parentId

  const response = await Model.create(data)

  if (!response) throw new CustomError(errors.error, 400)
  response.subServices = response.subServices || []
  return response
}

module.exports.updateOne = async (data) => {
  if (!data.parentId) delete data.parentId

  const response = await Model.findOneAndUpdate(
    {
      _id: ObjectId(data.id),
      franchiseId: ObjectId(data.franchiseId),
      organizationId: ObjectId(data.organizationId),
    },
    {
      $set: data,
      ...(!data.parentId ? { $unset: { parentId: "" } } : {}),
    },
    { new: true }
  ).lean()

  if (!response) throw new CustomError(errors.notFound, 400)
  response.subServices = response.subServices || []
  return response
}

module.exports.updateStatus = async (data) => {
  const response = await Model.findOneAndUpdate(
    {
      _id: ObjectId(data.id),
      franchiseId: ObjectId(data.franchiseId),
      organizationId: ObjectId(data.organizationId),
    },
    { $set: { status: data.status } },
    { new: true }
  )
    .select("_id")
    .lean()

  if (!response) throw new CustomError(errors.notFound, 400)
  return
}

module.exports.deleteOne = async (data) => {
  const subServices = await Model.find({ parentId: ObjectId(data.id) }).lean()
  const check = await JobsModel.findOne({
    services: {
      $in: [
        ObjectId(data.id),
        ...subServices.map((item) => ObjectId(item._id)),
      ],
    },
  }).lean()

  if (check) {
    throw new CustomError(errors.serviceCannotBeDeleted, 400)
  }

  // delete sub services
  await Model.deleteMany({ parentId: ObjectId(data.id) })

  // delete service
  await Model.findOneAndDelete({
    _id: ObjectId(data.id),
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
  }).lean()

  return
}
