const ENV = process.env

const dayjs = require("dayjs")

const { errors } = require("../../../utils/texts")
const { sendEmail } = require("../../../utils/mail")
const { emailTemplate } = require("../../../template/email")
const { CustomError } = require("../../../utils/customError")
const { hash, createJWT, useJWT } = require("../../../utils/helpers")

const Model = require("../models")
const UserService = require("../../users/services")
const OrgService = require("../../organizations/services")
const FranchiseService = require("../../organizations/services/franchises")
const FranchiseUsersService = require("../../organizations/services/franchises/users")

const getInviteMessage = (organizationName, franchiseName) => {
  return `You have been invited to join ${franchiseName} - ${organizationName} on ${ENV.APP_NAME}. The link will expire in 24 hours. Please click the link below to accept the invite.`
}

const formatInvite = (invite) => {
  return {
    ...invite,
    token: createJWT({ token: invite._id }),
  }
}

module.exports.getAll = async (data) => {
  const page = +data.page || 1
  const limit = +data.limit || +ENV.LIMIT

  const query = {
    franchiseId: data.franchiseId,
    organizationId: data.organizationId,
  }

  const totalData = await Model.find(query).countDocuments()

  let response = await Model.find(query)
    .skip((page - 1) * limit)
    .limit(limit)
    .lean()

  response = response.map(formatInvite)

  return {
    page,
    limit,
    totalData,
    totalPages: Math.ceil(totalData / limit),
    response,
  }
}

module.exports.createOne = async (data) => {
  let organization = await OrgService.getOne(data)
  let franchise = await FranchiseService.getOne(data)

  // Check if user already exists
  let user = await UserService.getOneByEmail(data.email, false)

  if (user) {
    let exists = await FranchiseUsersService.checkUserExists({
      ...data,
      userId: user._id,
    })
    if (exists) {
      throw new CustomError(errors.userAlreadyExistsInLocation, 400)
    }
  }

  // Check if invite already exists
  let invite = await Model.findOne({
    email: data.email,
    franchiseId: data.franchiseId,
    organizationId: data.organizationId,
  })
  if (invite) throw new CustomError(errors.alreadyInvited, 400)

  // Create invite
  invite = await Model.create(data)

  invite = formatInvite(invite.toObject())

  // Send email
  await sendEmail({
    to: data.email,
    subject: `Invitation email - ${ENV.APP_NAME}`,
    body: emailTemplate({
      name: data.firstName,
      button: "Accept Invite",
      message: getInviteMessage(organization.name, franchise.name),
      url: `${process.env.CLIENT_URL}/auth/accept-invite?token=${invite.token}`,
    }),
  })

  return invite
}

module.exports.deleteOne = async (data) => {
  const token = useJWT(data.token)

  await Model.findByIdAndDelete(token.token)
}

module.exports.checkInvite = async (data) => {
  const token = useJWT(data.token)

  // Check if invite already exists
  let invite = await Model.findById(token.token).lean()
  if (!invite) throw new CustomError(errors.invalidInvite, 400)

  const inviteHour = dayjs(invite.updatedAt)
  const nowHour = dayjs()
  const diff = nowHour.diff(inviteHour, "hour")

  if (diff > 24) throw new CustomError(errors.invalidInvite, 400)

  let user = await UserService.getOneByEmail(invite.email, false)

  // Add user to the organization if he/she already have account
  if (user) {
    let exists = await FranchiseUsersService.checkUserExists({
      userId: user._id,
      franchiseId: invite.franchiseId,
      organizationId: invite.organizationId,
    })
    if (exists) {
      throw new CustomError(errors.userAlreadyExistsInLocation, 400)
    }

    await FranchiseUsersService.addUser({
      role: "advisor",
      userId: user._id,
      franchiseId: invite.franchiseId,
      organizationId: invite.organizationId,
    })

    await this.deleteOne(data)
  }

  return {
    ...formatInvite(invite),
    userExists: !!user,
  }
}

module.exports.acceptInvite = async (data) => {
  const token = useJWT(data.token)

  // Check if invite already exists
  let invite = await Model.findById(token.token).lean()
  if (!invite) throw new CustomError(errors.invalidInvite, 400)

  const inviteHour = dayjs(invite.updatedAt)
  const nowHour = dayjs()
  const diff = nowHour.diff(inviteHour, "hour")

  if (diff > 24) throw new CustomError(errors.invalidInvite, 400)

  const franchise = await FranchiseService.getOne({
    franchiseId: invite.franchiseId,
    organizationId: invite.organizationId,
  })
  if (!franchise) throw new CustomError(errors.franchiseNotFound, 400)

  let user = await UserService.getOneByEmail(invite.email, false)

  if (user) {
    const exists = await FranchiseUsersService.checkUserExists({
      userId: user._id,
      franchiseId: invite.franchiseId,
      organizationId: invite.organizationId,
    })
    if (exists) {
      throw new CustomError(errors.userAlreadyExistsInLocation, 400)
    }
  } else {
    // Hash password
    data.password = hash(data.password)

    // Create User
    user = await UserService.createOne({
      status: "active",
      email: invite.email,
      password: data.password,
      lastName: invite.lastName,
      firstName: invite.firstName,
    })
  }

  await FranchiseUsersService.addUser({
    role: "advisor",
    userId: user._id,
    franchiseId: invite.franchiseId,
    organizationId: invite.organizationId,
  })

  await this.deleteOne(data)

  // Send email
  await sendEmail({
    to: user.email,
    subject: `Welcome - ${ENV.APP_NAME}`,
    body: emailTemplate({
      button: "Login",
      name: invite.firstName,
      url: `${process.env.CLIENT_URL}/auth/login`,
      message: `Welcome to ${ENV.APP_NAME}. You have been added to the ${franchise.name}. You can now login to the app.`,
    }),
  })
}

module.exports.resendInvite = async (data) => {
  const token = useJWT(data.token)

  const invite = await Model.findById(token.token)
  if (!invite) throw new CustomError(errors.invalidInvite, 400)

  const organization = await OrgService.getOne({
    organizationId: invite.organizationId,
  })
  const franchise = await FranchiseService.getOne({
    franchiseId: invite.franchiseId,
    organizationId: invite.organizationId,
  })

  await invite.update({ $set: { updatedAt: new Date() } })

  // Send email
  await sendEmail({
    to: invite.email,
    subject: `Invitation email - ${ENV.APP_NAME}`,
    body: emailTemplate({
      name: invite.firstName,
      button: "Accept Invite",
      message: getInviteMessage(organization.name, franchise.name),
      url: `${process.env.CLIENT_URL}/auth/accept-invite?token=${data.token}`,
    }),
  })
}
