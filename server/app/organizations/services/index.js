const { ObjectId } = require("mongodb")

const { errors } = require("../../../utils/texts")
const { CustomError } = require("../../../utils/customError")

const Model = require("../models")
const FranchiseModel = require("../models/franchise")

const FranchiseService = require("./franchises")

const checkName = async (data) => {
  const result = await Model.findOne({ name: data.name }).lean()

  if (result) throw new CustomError(errors.organizationNameExists, 400)
}

module.exports.getAll = async (data) => {
  const query = { status: { $ne: "inactive" } }

  if (data.status) query["status"] = data.status
  if (data.userId) query["users.userId"] = ObjectId(data.userId)

  const result = await Model.aggregate([
    {
      $match: query,
    },
    {
      $lookup: {
        from: FranchiseModel.collection.name,
        localField: "_id",
        foreignField: "organizationId",
        as: "franchises",
        pipeline: [
          ...(data.userId
            ? [{ $match: { "users.userId": ObjectId(data.userId) } }]
            : []),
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
        ],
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
    {
      $match: {
        franchises: { $ne: [] },
      },
    },
  ])

  return result
}

module.exports.getOne = async (data) => {
  const result = await Model.aggregate([
    {
      $match: {
        _id: ObjectId(data.organizationId),
      },
    },
    {
      $lookup: {
        from: FranchiseModel.collection.name,
        localField: "_id",
        foreignField: "organizationId",
        as: "franchises",
        pipeline: [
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
        ],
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

  data.users = data.users.map((user) => ({
    ...user,
    isOwner: true,
  }))

  const result = await Model.create(data)

  if (!result) throw new CustomError(errors.error, 400)

  // Create a default franchise
  await FranchiseService.createOne({
    ...data,
    name: "Default",
    organizationId: result._id,
  })

  return result
}

module.exports.deleteOne = async (data) => {
  const result = await Model.findByIdAndUpdate(
    data.organizationId,
    { $set: { status: "inactive" } },
    { new: true }
  )
    .select("-users")
    .lean()

  if (!result) throw new CustomError(errors.error, 400)

  // Deactivate all franchises
  await FranchiseService.deleteOrgOnes({
    organizationId: result._id,
  })

  return result
}
