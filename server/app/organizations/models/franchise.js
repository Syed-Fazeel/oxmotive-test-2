const mongoose = require("mongoose")
const Schema = mongoose.Schema

const { ORG_ROLES, STATUSES } = require("../../../utils/constants")

const model = new Schema(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "organization",
      required: true,
    },
    name: {
      trim: true,
      type: String,
      required: true,
    },
    phone: {
      type: String,
    },
    email: {
      trim: true,
      type: String,
    },
    logo: {
      type: String,
    },
    users: [
      {
        _id: false,
        userId: {
          type: Schema.Types.ObjectId,
          ref: "user",
        },
        role: {
          type: String,
          enum: ORG_ROLES,
          default: ORG_ROLES[0],
        },
        isOwner: {
          type: Boolean,
          default: false,
        },
      },
    ],
    status: {
      type: String,
      enum: STATUSES,
      default: STATUSES[0],
    },
  },
  { versionKey: false, timestamps: true }
)

module.exports = mongoose.model("franchise", model)
