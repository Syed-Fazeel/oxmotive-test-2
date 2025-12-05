const mongoose = require("mongoose")
const Schema = mongoose.Schema

const { STATUSES } = require("../../../utils/constants")

const model = new Schema(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "organization",
      required: true,
    },
    franchiseId: {
      type: Schema.Types.ObjectId,
      ref: "franchise",
      required: true,
    },
    name: {
      trim: true,
      type: String,
      required: true,
    },
    parentId: {
      type: Schema.Types.ObjectId,
      required: false,
      ref: "service",
    },
    makes: [
      {
        type: String,
        required: false,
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

module.exports = mongoose.model("vehicle", model)
