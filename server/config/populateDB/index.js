const JobsModel = require("../../app/jobs/models")
const UsersModel = require("../../app/users/models")
const OrgModel = require("../../app/organizations/models")
const ServicesModel = require("../../app/services/models")
const VehiclesModel = require("../../app/vehicles/models")
const CustomersModel = require("../../app/customers/models")
const FranchisesModels = require("../../app/organizations/models/franchise")
const FranchiseMetadataModel = require("../../app/organizations/models/metadata")

const JOBS = require("./jobs.json")
const USERS = require("./users.json")
const SERVICES = require("./services.json")
const VEHICLES = require("./vehicles.json")
const FRANCHISES = require("./franchises.json")
const CUSTOMERS = require("./customers.json")
const ORGANIZATIONS = require("./organizations.json")
const ORGANIZATION_METADATA = require("./organization-metadatas.json")

const { randomDate } = require("../../utils/helpers")
const { JOB_STATUSES } = require("../../utils/constants")

const populateData = async () => {
  await UsersModel.deleteMany({})
  await OrgModel.deleteMany({})
  await ServicesModel.deleteMany({})
  await VehiclesModel.deleteMany({})
  await CustomersModel.deleteMany({})
  await JobsModel.deleteMany({})
  await FranchisesModels.deleteMany({})
  await FranchiseMetadataModel.deleteMany({})

  await UsersModel.insertMany(USERS)
  await OrgModel.insertMany(ORGANIZATIONS)
  await ServicesModel.insertMany(SERVICES)
  await VehiclesModel.insertMany(VEHICLES)
  await FranchisesModels.insertMany(FRANCHISES)
  await FranchiseMetadataModel.insertMany(ORGANIZATION_METADATA)
  await CustomersModel.insertMany(CUSTOMERS)
  await JobsModel.insertMany(JOBS)

  return "Data populated successfully"
}

const createData = async () => {
  // customers
  await CustomersModel.insertMany(
    new Array(25).fill(0).map((_, i) => {
      const date = randomDate(new Date(2022, 0, 1), new Date())
      return {
        organizationId: "62cb38c3545e2c21105f227d",
        firstName: `Customer ${i + 1}`,
        createdAt: date,
        updatedAt: date,
      }
    })
  )

  // jobs
  let customers = await CustomersModel.find().select("_id").lean()
  customers = customers.map((i) => i._id)
  let services = await ServicesModel.find().select("_id").lean()
  services = services.map((i) => i._id)

  await JobsModel.deleteMany()
  await JobsModel.insertMany(
    new Array(50).fill(0).map((_, i) => {
      const date = randomDate(new Date(2022, 0, 1), new Date())
      const endDate = randomDate(date, new Date())
      const customer = customers[Math.floor(Math.random() * customers.length)]
      const service = services[Math.floor(Math.random() * services.length)]
      const status =
        JOB_STATUSES[Math.floor(Math.random() * JOB_STATUSES.length)]

      return {
        organizationId: "62cb38c3545e2c21105f227d",
        customer: customer,
        services: [service],
        createdAt: date,
        updatedAt: date,
        status: status,
        vehicle: {
          vinNumber: "123456789",
          licenseNumber: "123456789",
          color: "red",
          make: "make",
          model: "model",
          year: "2020",
        },
        estimatedCompletionDate: endDate,
        paymentType: "cash",
      }
    })
  )
}

module.exports = populateData
