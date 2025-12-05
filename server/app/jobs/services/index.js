const { ObjectId } = require("mongodb")

const { sendSMS } = require("../../../utils/sms")
const { getS3Url } = require("../../../utils/aws")
const { errors } = require("../../../utils/texts")
const { sendEmail } = require("../../../utils/mail")
const { CustomError } = require("../../../utils/customError")
const { emailTemplate } = require("../../../template/invoice")
const {
  getName,
  titleCase,
  formatDate,
  randomGenerator,
} = require("../../../utils/helpers")

const Model = require("../models")
const UserModel = require("../../users/models")
const ServicesModel = require("../../services/models")
const CustomerModel = require("../../customers/models")
const OrganizationService = require("../../organizations/services")
const FranchiseService = require("../../organizations/services/franchises")

const ENV = process.env

const generateJobId = async (data) => {
  const organization = await OrganizationService.getOne({
    organizationId: data.organizationId,
  })
  const franchise = await FranchiseService.getOne({
    franchiseId: data.franchiseId,
    organizationId: data.organizationId,
  })

  let jobId = `${organization.name.substring(0, 3)}${franchise.name.substring(
    0,
    3
  )}${randomGenerator(6)}`

  jobId = jobId.toUpperCase()

  const job = await Model.findOne({
    jobId,
  })

  if (job) return await generateJobId(data)

  return jobId
}

const checkOrCreateCustomer = async (data) => {
  const query = {
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
    $or: [],
  }

  if (data.customer.firstName) {
    query["$or"].push({
      $and: [
        { firstName: data.customer.firstName },
        { lastName: data.customer.lastName },
      ],
    })
  }

  const customer = await CustomerModel.findOne(query).lean()

  if (customer) return customer._id

  const newCustomer = await CustomerModel.create({
    ...data.customer,
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
  })

  return newCustomer._id
}

module.exports.getAll = async (data) => {
  const page = +data.page || 1
  const limit = +data.limit || +ENV.LIMIT

  let endDate = new Date()
  let startDate = new Date()

  if (data.interval === "day") {
    startDate.setDate(startDate.getDate() - 1)
  }
  if (data.interval === "week") {
    startDate.setDate(startDate.getDate() - 7)
  }
  if (data.interval === "month") {
    startDate.setMonth(startDate.getMonth() - 1)
  }
  if (data.interval === "year") {
    startDate.setFullYear(startDate.getFullYear() - 1)
  }
  if (data.startDate) {
    startDate = new Date(data.startDate)
  }
  if (data.endDate) {
    endDate = new Date(data.endDate)
  }

  const query = {
    status: { $ne: "cancelled" },
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
  }

  if (data.status) query["status"] = data.status
  if (data.service) query["services"] = ObjectId(data.service)
  if (data.interval) {
    query["createdAt"] = {
      $gte: startDate,
      $lte: endDate,
    }
  }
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

  const sort = {}

  if (data.sortBy) sort[data.sortBy] = data.sortValue === "desc" ? -1 : 1
  else sort["createdAt"] = -1

  const response = await Model.aggregate([
    { $match: query },
    {
      $lookup: {
        from: UserModel.collection.name,
        localField: "userId",
        foreignField: "_id",
        as: "userId",
        pipeline: [
          {
            $project: {
              _id: 1,
              email: 1,
              phone: 1,
              image: 1,
              lastName: 1,
              firstName: 1,
            },
          },
        ],
      },
    },
    {
      $lookup: {
        from: CustomerModel.collection.name,
        localField: "customer",
        foreignField: "_id",
        as: "customer",
      },
    },
    {
      $unwind: {
        path: "$userId",
      },
    },
    {
      $unwind: {
        path: "$customer",
      },
    },
    {
      $addFields: {
        "customer.name": {
          $concat: [
            "$customer.firstName",
            { $ifNull: [{ $concat: [" ", "$customer.lastName"] }, ""] },
          ],
        },
      },
    },
    ...(data.customer
      ? [
          {
            $match: {
              "customer.name": {
                $regex: data.customer,
                $options: "i",
              },
            },
          },
        ]
      : []),
    {
      $lookup: {
        from: ServicesModel.collection.name,
        localField: "services",
        foreignField: "_id",
        as: "services",
        pipeline: [
          {
            $lookup: {
              from: ServicesModel.collection.name,
              localField: "parentId",
              foreignField: "_id",
              as: "parentId",
            },
          },
          {
            $unwind: {
              path: "$parentId",
              preserveNullAndEmptyArrays: true,
            },
          },
        ],
      },
    },
    {
      $sort: sort,
    },
    {
      $skip: (page - 1) * limit,
    },
    {
      $limit: limit,
    },
    {
      $addFields: {
        paymentAmount: {
          $toString: {
            $ifNull: ["$paymentAmount", 0],
          },
        },
      },
    },
  ])

  const totalData = await Model.find(query).countDocuments()

  return {
    page,
    limit,
    totalData,
    totalPages: Math.ceil(totalData / limit),
    response,
  }
}

module.exports.getOne = async (data) => {
  const query = {
    _id: ObjectId(data.id),
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
  }

  let response = await Model.aggregate([
    {
      $match: query,
    },
    {
      $lookup: {
        from: UserModel.collection.name,
        localField: "userId",
        foreignField: "_id",
        as: "userId",
        pipeline: [
          {
            $project: {
              _id: 1,
              email: 1,
              phone: 1,
              image: 1,
              lastName: 1,
              firstName: 1,
            },
          },
        ],
      },
    },
    {
      $lookup: {
        from: CustomerModel.collection.name,
        localField: "customer",
        foreignField: "_id",
        as: "customer",
      },
    },
    {
      $unwind: {
        path: "$userId",
      },
    },
    {
      $unwind: {
        path: "$customer",
      },
    },
    {
      $addFields: {
        "customer.name": {
          $concat: [
            "$customer.firstName",
            { $ifNull: [{ $concat: [" ", "$customer.lastName"] }, ""] },
          ],
        },
      },
    },
    {
      $lookup: {
        from: ServicesModel.collection.name,
        localField: "services",
        foreignField: "_id",
        as: "services",
        pipeline: [
          {
            $lookup: {
              from: ServicesModel.collection.name,
              localField: "parentId",
              foreignField: "_id",
              as: "parentId",
            },
          },
          {
            $unwind: {
              path: "$parentId",
              preserveNullAndEmptyArrays: true,
            },
          },
        ],
      },
    },
  ])

  response = response[0]

  if (!response) throw new CustomError(errors.notFound, 400)

  if (response.customerSign) {
    response.customerSign = {
      ...response.customerSign,
      url: getS3Url(response.customerSign.key, response.customerSign.bucket),
    }
  }

  if (response.vehicle?.vinNumberImage) {
    response.vehicle.vinNumberImage = {
      ...response.vehicle.vinNumberImage,
      url: getS3Url(
        response.vehicle.vinNumberImage.key,
        response.vehicle.vinNumberImage.bucket
      ),
    }
  }

  if (response.vehicle?.licenseNumberImage) {
    response.vehicle.licenseNumberImage = {
      ...response.vehicle.licenseNumberImage,
      url: getS3Url(
        response.vehicle.licenseNumberImage.key,
        response.vehicle.licenseNumberImage.bucket
      ),
    }
  }

  if (Array.isArray(response.images)) {
    response.images = response.images.map((image) => ({
      ...image,
      url: getS3Url(image.key, image.bucket),
    }))
  }

  if (Array.isArray(response.videos)) {
    response.videos = response.videos.map((image) => ({
      ...image,
      url: getS3Url(image.key, image.bucket),
    }))
  }

  response.paymentAmount = String(response?.paymentAmount ?? 0)

  return response
}

module.exports.createOne = async (data) => {
  data.jobId = await generateJobId(data)
  data.customer = await checkOrCreateCustomer(data)

  const job = await Model.create(data)
  if (!job) throw new CustomError(errors.error, 400)

  if (data.invoice) this.sendInvoice({ ...data, id: job._id })

  const response = await this.getOne({
    id: job._id,
    userId: data.userId,
    franchiseId: data.franchiseId,
    organizationId: data.organizationId,
  })

  return response
}

module.exports.updateStatus = async (data) => {
  const query = {
    _id: ObjectId(data.id),
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
  }

  const job = await Model.findOneAndUpdate(
    query,
    { $set: { status: data.status } },
    { new: true }
  )
    .populate("customer")
    .lean()
  if (!job) throw new CustomError(errors.notFound, 400)

  const metadata = await FranchiseService.getMetadata(data)

  if (
    job.notify &&
    job.customer.phone &&
    metadata?.sendMessages &&
    metadata?.statusTexts
  ) {
    let statusText = metadata.statusTexts.find(
      (statusText) => statusText.status === data.status
    )
    if (statusText?.text) {
      sendSMS({ to: job.customer.phone, body: statusText.text })
    }
  }

  const response = await this.getOne({
    id: job._id,
    userId: data.userId,
    isAdmin: data.isAdmin,
    franchiseId: data.franchiseId,
    organizationId: data.organizationId,
  })

  return response
}

module.exports.updateCompletionDate = async (data) => {
  const query = {
    _id: ObjectId(data.id),
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
  }

  const job = await Model.findOneAndUpdate(
    query,
    {
      $set: {
        estimatedCompletionDate: data.estimatedCompletionDate,
      },
    },
    { new: true }
  ).lean()
  if (!job) throw new CustomError(errors.notFound, 400)

  const response = await this.getOne({
    id: job._id,
    userId: data.userId,
    isAdmin: data.isAdmin,
    franchiseId: data.franchiseId,
    organizationId: data.organizationId,
  })

  return response
}

module.exports.cancelOne = async (data) => {
  const query = {
    _id: ObjectId(data.id),
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
  }

  const response = await Model.findOneAndUpdate(
    query,
    {
      $set: {
        status: "cancelled",
      },
    },
    { new: true }
  ).lean()

  if (!response) throw new CustomError(errors.notFound, 400)
}

module.exports.sendInvoice = async (data) => {
  const job = await this.getOne(data)
  if (!job?.customer?.email) throw new CustomError(errors.error, 400)

  const metadata = await FranchiseService.getMetadata(data)

  const emailData = [
    {
      title: "Job Details",
      values: [
        {
          text: "Job ID",
          description: job?.jobId ?? "",
        },
        {
          text: "Job Creation Date",
          description: formatDate(job?.createdAt),
        },
        {
          text: "Job Completion Date",
          description: formatDate(job?.estimatedCompletionDate),
        },
        {
          text: "Services",
          description: job?.services
            .map((e) =>
              e.parentId ? `${e.parentId.name} | ${e.name}` : e.name
            )
            .join(", "),
        },
        {
          text: "Job Status",
          description: titleCase(job?.status),
        },
        {
          text: "Payment Type",
          description: titleCase(job?.paymentType),
        },
        {
          text: "Amount",
          description: `${job?.paymentAmount ?? "0"} $`,
        },
        {
          text: "Note",
          description: job?.description ?? "",
        },
      ],
    },
    {
      title: "Customer Information",
      values: [
        {
          text: "Full Name",
          description: getName(job?.customer),
        },
        {
          text: "Email Address",
          description: job?.customer?.email ?? "",
        },
        {
          text: "Phone Number",
          description: job?.customer?.phone ?? "",
        },
        ...(job?.customerSign?.url
          ? [
              {
                text: "Signature",
                description: "Download File",
                url: job?.customerSign?.url ?? "",
                render: job?.customerSign?.url
                  ? `<img alt="customer signature" src="${job?.customerSign?.url}" style="width: 200px; height: 60px;" />`
                  : "",
              },
            ]
          : []),
      ],
    },
    {
      title: "Vehicle Information",
      values: [
        {
          text: "Make",
          description: job?.vehicle?.make ?? "",
        },
        {
          text: "Model",
          description: job?.vehicle?.model ?? "",
        },
        {
          text: "Color",
          description: job?.vehicle?.color ?? "",
        },
        {
          text: "Year",
          description: job?.vehicle?.year ?? "",
        },
        {
          text: "License Plate #",
          description: job?.vehicle?.licenseNumber ?? "",
          url: job?.vehicle?.licenseNumberImage?.url ?? undefined,
        },
        {
          text: "VIN #",
          description: job?.vehicle?.vinNumber ?? "",
          url: job?.vehicle?.vinNumberImage?.url ?? undefined,
        },
      ],
    },
    {
      title: "Media",
      values: [
        ...(job?.images?.map((e) => ({
          url: e.url,
          text: "Image",
          description: "Download File",
        })) || []),
        ...(job?.videos?.map((e) => ({
          url: e.url,
          text: "Video",
          description: "Download File",
        })) || []),
      ],
    },
  ]

  // Send email
  await sendEmail({
    to: job?.customer?.email,
    subject: `${job?.jobId ?? ""} Invoice - ${ENV.APP_NAME}`,
    body: emailTemplate({
      data: emailData,
      jobId: job?.jobId ?? "",
      name: getName(job?.customer),
      note: metadata?.jobInvoiceNote,
      termsOfUse: metadata?.termsOfUse,
      privacyPolicy: metadata?.privacyPolicy,
    }),
  })
}
