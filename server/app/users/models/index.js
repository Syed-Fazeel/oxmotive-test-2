const mongoose = require("mongoose")
const Schema = mongoose.Schema

const { ROLES, USER_STATUSES, THEME } = require("../../../utils/constants")

const model = new Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
    },
    email: {
      trim: true,
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
    },
    gender: {
      type: String,
    },
    dateOfBirth: {
      type: Date,
    },
    image: {
      type: String,
    },
    fcmToken: {
      type: String,
    },
    theme: {
      enum: THEME,
      type: String,
      default: THEME[0],
    },
    lastLogin: {
      organizationId: {
        type: Schema.Types.ObjectId,
        ref: "organization",
      },
      franchiseId: {
        type: Schema.Types.ObjectId,
        ref: "franchise",
      },
      ip: {
        type: String,
      },
      timestamp: {
        type: Date,
        default: Date.now,
      },
    },
    role: {
      trim: true,
      type: String,
      enum: ROLES,
      default: ROLES[0],
    },
    status: {
      type: String,
      enum: USER_STATUSES,
      default: USER_STATUSES[0],
    },
  },
  { versionKey: false, timestamps: true }
)

module.exports = mongoose.model("user", model)
