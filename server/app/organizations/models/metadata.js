const mongoose = require("mongoose")
const Schema = mongoose.Schema

const { JOB_STATUSES } = require("../../../utils/constants")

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
    jobInvoiceNote: {
      default: "",
      type: String,
    },
    reviewMessage: {
      default: "",
      type: String,
    },
    feedbackMessage: {
      default: "",
      type: String,
    },
    promotionalMessage: {
      default: "",
      type: String,
    },
    sendMessages: {
      default: true,
      type: Boolean,
    },
    statusTexts: [
      {
        status: {
          default: "",
          type: String,
          enum: JOB_STATUSES,
        },
        text: {
          default: "",
          type: String,
        },
      },
    ],
  },
  { versionKey: false, timestamps: true }
)

module.exports = mongoose.model("franchise-metadata", model)
