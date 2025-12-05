const { errors } = require("../../../utils/texts")
const { CustomError } = require("../../../utils/customError")

const Model = require("../models")
const UserModel = require("../../users/models")

module.exports.getUsers = async (data) => {
  const org = await Model.findOne({
    _id: data.organizationId,
    "users.userId": data.userId,
  })
    .populate("users.userId")
    .select("users")
    .lean()

  if (!org) throw new CustomError(errors.organizationNotFound, 400)

  const users = org.users.map((user) => {
    delete user.userId.password
    return {
      ...user.userId,
      role: user.role,
    }
  })

  return users
}

module.exports.addUser = async (data) => {
  const org = await Model.findByIdAndUpdate(
    data.organizationId,
    {
      $addToSet: {
        users: {
          role: data.role,
          userId: data.userId,
        },
      },
    },
    {
      new: true,
    }
  )
    .select("-users")
    .lean()

  return org
}

module.exports.updateUser = async (data) => {
  const response = await UserModel.findByIdAndUpdate(
    data.id,
    {
      $set: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
      },
    },
    {
      new: true,
    }
  )
    .select("_id firstName lastName email phone")
    .lean()

  return response
}

module.exports.updateUserRole = async (data) => {
  await Model.findOneAndUpdate(
    {
      "users.userId": Object(data.id),
    },
    {
      $set: {
        "users.$.role": data.role,
      },
    },
    {
      new: true,
    }
  )
    .select("_id")
    .lean()
}

module.exports.removeUser = async (data) => {
  await Model.findByIdAndUpdate(
    data.organizationId,
    {
      $pull: {
        users: { userId: data.id },
      },
    },
    {
      new: true,
    }
  )
    .select("_id")
    .lean()
}

module.exports.getUserRole = async (data) => {
  const org = await Model.findOne({
    _id: data.organizationId,
    "users.userId": data.userId,
  })
    .select("users")
    .lean()

  const role = org.users.find(
    (user) => String(user.userId) === String(data.userId)
  ).role

  return role
}

module.exports.checkUserExists = async (data) => {
  const user = await Model.findOne({
    _id: data.organizationId,
    "users.userId": data.userId,
  })
    .select("_id")
    .lean()

  return !!user
}

module.exports.deactivateUserOrganizations = async (data) => {
  await Model.updateMany(
    {
      users: {
        $elemMatch: { userId: data.userId, role: "admin", isOwner: true },
      },
    },
    {
      $set: { status: "inactive" },
    }
  )
    .select("_id")
    .lean()
}
