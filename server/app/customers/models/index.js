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
      required: false,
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
    reviewedAt: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: STATUSES,
      default: STATUSES[0],
    },
  },
  { versionKey: false, timestamps: true }
)

module.exports = mongoose.model("customer", model)
