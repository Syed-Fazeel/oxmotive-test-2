const mongoose = require("mongoose")
const Schema = mongoose.Schema

const { JOB_STATUSES } = require("../../../utils/constants")

const model = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "user",
    },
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
    jobId: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    estimatedCompletionDate: {
      type: Date,
      required: true,
    },
    paymentType: {
      type: String,
      required: true,
    },
    paymentAmount: {
      type: Number,
      required: true,
    },
    notify: {
      type: Boolean,
      default: false,
    },
    reviewed: {
      type: Boolean,
      default: false,
    },
    customer: {
      type: Schema.Types.ObjectId,
      ref: "customer",
      required: true,
    },
    customerSign: {
      key: {
        type: String,
        required: false,
      },
      bucket: {
        type: String,
        required: false,
      },
    },
    vehicle: {
      vinNumber: {
        type: String,
        required: false,
      },
      vinNumberImage: {
        key: {
          type: String,
          required: false,
        },
        bucket: {
          type: String,
          required: false,
        },
      },
      licenseNumber: {
        type: String,
        required: false,
      },
      licenseNumberImage: {
        key: {
          type: String,
          required: false,
        },
        bucket: {
          type: String,
          required: false,
        },
      },
      color: {
        type: String,
        required: true,
      },
      make: {
        type: String,
        required: true,
      },
      model: {
        type: String,
        required: true,
      },
      year: {
        type: String,
        required: true,
      },
    },
    services: [
      {
        type: Schema.Types.ObjectId,
        ref: "service",
        required: true,
      },
    ],
    images: [
      {
        key: {
          type: String,
          required: true,
        },
        bucket: {
          type: String,
          required: true,
        },
      },
    ],
    videos: [
      {
        key: {
          type: String,
          required: true,
        },
        bucket: {
          type: String,
          required: true,
        },
      },
    ],
    status: {
      type: String,
      enum: JOB_STATUSES,
      default: "checked_in",
    },
  },
  { versionKey: false, timestamps: true }
)

module.exports = mongoose.model("job", model)
