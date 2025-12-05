const ENV = process.env

const ObjectId = require("mongodb").ObjectID

const JobsModel = require("../../jobs/models")
const ServicesModel = require("../../services/models")
const CustomersModel = require("../../customers/models")

const { JOB_STATUSES } = require("../../../utils/constants")

const getDateFilter = (data) => {
  let endDate = new Date()
  let startDate = new Date()
  let group = {}

  // set hours, minutes, seconds and milliseconds to 0
  startDate.setHours(1, 0, 0, 0)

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

  let previousEndDate = new Date(startDate)
  let previousStartDate = new Date(startDate)

  let diff = endDate.getTime() - startDate.getTime()
  let days = Math.floor(diff / (1000 * 60 * 60 * 24))
  let weeks = Math.floor(days / 7)
  let months = Math.floor(days / 30)
  let years = Math.floor(days / 365)

  if (days > 0 || weeks > 0) {
    group = { $dayOfWeek: "$createdAt" }
  }
  if (months > 0) {
    group = { $dateToString: { format: "%m", date: "$createdAt" } }
  }
  if (years > 0) {
    group = { $dateToString: { format: "%Y", date: "$createdAt" } }
  }

  if (years > 0) {
    previousStartDate.setFullYear(previousStartDate.getFullYear() - years)
  } else if (months > 0) {
    previousStartDate.setMonth(previousStartDate.getMonth() - months)
  } else if (days > 0 || weeks > 0) {
    previousStartDate.setDate(previousStartDate.getDate() - days)
  }

  return { group, startDate, endDate, previousStartDate, previousEndDate }
}

module.exports.getSummary = async (data) => {
  const customers = await CustomersModel.find({
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
  }).countDocuments()

  let jobs = await JobsModel.aggregate([
    {
      $match: {
        franchiseId: ObjectId(data.franchiseId),
        organizationId: ObjectId(data.organizationId),
      },
    },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ])

  jobs = JOB_STATUSES.reduce(
    (acc, curr) => {
      let count = 0

      const job = jobs.find((job) => job._id === curr)
      if (job) count = job.count

      acc[curr] = count
      acc["total"] += count
      return acc
    },
    { total: 0 }
  )

  return { ...jobs, customers }
}

module.exports.getJobs = async (data) => {
  const { startDate, endDate, previousStartDate, previousEndDate } =
    getDateFilter(data)

  const currentData = await JobsModel.find({
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
    createdAt: {
      $gte: startDate,
      $lte: endDate,
    },
  }).countDocuments()

  const previousData = await JobsModel.find({
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
    createdAt: {
      $gte: previousStartDate,
      $lt: previousEndDate,
    },
  }).countDocuments()

  return { currentData, previousData }
}

module.exports.getCustomers = async (data) => {
  const { startDate, endDate, previousStartDate, previousEndDate } =
    getDateFilter(data)

  const currentData = await CustomersModel.find({
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
    createdAt: {
      $gte: startDate,
      $lte: endDate,
    },
  }).countDocuments()

  const previousData = await CustomersModel.find({
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
    createdAt: {
      $gte: previousStartDate,
      $lt: previousEndDate,
    },
  }).countDocuments()

  return { currentData, previousData }
}

module.exports.getChartsJobs = async (data) => {
  const { group, startDate, endDate } = getDateFilter(data)

  const response = await JobsModel.aggregate([
    {
      $match: {
        franchiseId: ObjectId(data.franchiseId),
        organizationId: ObjectId(data.organizationId),
        createdAt: {
          $gte: startDate,
          $lte: endDate,
        },
      },
    },
    {
      $group: {
        _id: group,
        count: { $sum: 1 },
      },
    },
    {
      $sort: {
        _id: 1,
      },
    },
    {
      $project: {
        _id: 0,
        label: "$_id",
        value: "$count",
      },
    },
  ])

  return response
}

module.exports.getChartsServices = async (data) => {
  const { startDate, endDate } = getDateFilter(data)

  const response = await ServicesModel.aggregate([
    {
      $match: {
        franchiseId: ObjectId(data.franchiseId),
        organizationId: ObjectId(data.organizationId),
        parentId: null,
        status: "active",
      },
    },
    {
      $lookup: {
        from: ServicesModel.collection.name,
        localField: "_id",
        foreignField: "parentId",
        as: "subServices",
        pipeline: [
          {
            $lookup: {
              from: JobsModel.collection.name,
              localField: "_id",
              foreignField: "services",
              as: "jobsCount",
              pipeline: [
                {
                  $match: {
                    createdAt: {
                      $gte: startDate,
                      $lte: endDate,
                    },
                  },
                },
                {
                  $count: "jobsCount",
                },
              ],
            },
          },
          {
            $project: {
              _id: 1,
              name: 1,
              jobsCount: {
                $ifNull: [{ $first: "$jobsCount.jobsCount" }, 0],
              },
            },
          },
        ],
      },
    },
    {
      $lookup: {
        from: JobsModel.collection.name,
        localField: "_id",
        foreignField: "services",
        as: "jobsCount",
        pipeline: [
          {
            $match: {
              createdAt: {
                $gte: startDate,
                $lte: endDate,
              },
            },
          },
          {
            $count: "jobsCount",
          },
        ],
      },
    },
    {
      $project: {
        _id: 1,
        name: 1,
        jobsCount: {
          $ifNull: [{ $first: "$jobsCount.jobsCount" }, 0],
        },
        subServices: 1,
        subServicesjobsCount: {
          $sum: "$subServices.jobsCount",
        },
      },
    },
    {
      $addFields: {
        totalJobsCount: {
          $sum: ["$jobsCount", "$subServicesjobsCount"],
        },
      },
    },
  ])

  return response
}

module.exports.getChartsCustomers = async (data) => {
  const { group, startDate, endDate } = getDateFilter(data)

  const response = await CustomersModel.aggregate([
    {
      $match: {
        franchiseId: ObjectId(data.franchiseId),
        organizationId: ObjectId(data.organizationId),
        createdAt: {
          $gte: startDate,
          $lte: endDate,
        },
      },
    },
    {
      $group: {
        _id: group,
        count: { $sum: 1 },
      },
    },
    {
      $sort: {
        _id: 1,
      },
    },
    {
      $project: {
        _id: 0,
        label: "$_id",
        value: "$count",
      },
    },
  ])

  return response
}

module.exports.getChartsJobsStatus = async (data) => {
  const { startDate, endDate } = getDateFilter(data)

  const response = await JobsModel.aggregate([
    {
      $match: {
        franchiseId: ObjectId(data.franchiseId),
        organizationId: ObjectId(data.organizationId),
        createdAt: {
          $gte: startDate,
          $lte: endDate,
        },
      },
    },
    {
      $group: {
        _id: "$status",
        count: {
          $sum: 1,
        },
      },
    },
    {
      $project: {
        _id: 0,
        status: "$_id",
        count: "$count",
      },
    },
  ])

  return response
}

module.exports.getChartsCustomersJobs = async (data) => {
  const page = +data.page || 1
  const limit = +data.limit || +ENV.LIMIT

  const { startDate, endDate } = getDateFilter(data)

  const query = {
    franchiseId: ObjectId(data.franchiseId),
    organizationId: ObjectId(data.organizationId),
    createdAt: {
      $gte: startDate,
      $lte: endDate,
    },
  }

  const response = await JobsModel.aggregate([
    {
      $match: query,
    },
    {
      $lookup: {
        from: CustomersModel.collection.name,
        localField: "customer",
        foreignField: "_id",
        as: "customer",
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
      $unwind: "$customer",
    },
    {
      $group: {
        _id: "$customer._id",
        customer: {
          $first: "$customer",
        },
        jobsCount: {
          $sum: 1,
        },
      },
    },
    {
      $sort: {
        jobsCount: -1,
      },
    },
    {
      $skip: (page - 1) * limit,
    },
    {
      $limit: limit,
    },
  ])

  let totalData = await JobsModel.aggregate([
    {
      $match: query,
    },
    {
      $lookup: {
        from: CustomersModel.collection.name,
        localField: "customer",
        foreignField: "_id",
        as: "customer",
        pipeline: [
          {
            $project: {
              _id: 1,
            },
          },
        ],
      },
    },
    {
      $unwind: "$customer",
    },
    {
      $group: {
        _id: "$customer._id",
        customer: {
          $first: "$customer",
        },
      },
    },
    {
      $count: "count",
    },
  ])

  if (totalData[0]) totalData = totalData[0].count
  else totalData = 0

  return {
    page,
    limit,
    totalData,
    totalPages: Math.ceil(totalData / limit),
    response,
  }
}
