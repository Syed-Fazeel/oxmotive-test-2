const TokenModel = require("../models/token")
const UserService = require("../../users/services")
const OrgService = require("../../organizations/services")

const { errors } = require("../../../utils/texts")
const { sendEmail } = require("../../../utils/mail")
const { resetUrlExpiration } = require("../../../utils/aws")
const { emailTemplate } = require("../../../template/email")
const { CustomError } = require("../../../utils/customError")
const {
  hash,
  useJWT,
  titleCase,
  createJWT,
  compareHash,
} = require("../../../utils/helpers")

const ENV = process.env

const getToken = async (data, throwError = true) => {
  const token = await TokenModel.findById(data.token).lean()

  if (throwError && !token?.email) {
    throw new CustomError(errors.tokenInvalid, 400)
  }

  return token
}

const createToken = async (data) => {
  const token = await TokenModel.findOneAndUpdate(
    { email: data.email },
    { $set: { type: data.type } },
    { new: true, upsert: true }
  ).lean()
  if (!token) throw new CustomError(errors.error, 400)

  return token
}

const deleteToken = async (data) => {
  await TokenModel.findByIdAndDelete(data.token)
}

const loginResponse = async (user, refreshToken) => {
  delete user.password

  if (user.status === "inactive") {
    throw new CustomError(errors.accountInactive, 400)
  }

  user.image = resetUrlExpiration(user.image)

  user.organizations = await OrgService.getAll({ userId: user._id })
  if (user.organizations.length < 1) {
    throw new CustomError(errors.noOrganization, 400)
  }

  let franchise = null
  let organization = null
  if (user?.lastLogin?.organizationId) {
    organization = user.organizations.find(
      (org) => String(org._id) === String(user.lastLogin.organizationId)
    )
  }
  if (!organization) organization = user.organizations[0]

  if (user?.lastLogin?.franchiseId) {
    franchise = organization.franchises.find(
      (fr) => String(fr._id) === String(user.lastLogin.franchiseId)
    )
  }
  if (!franchise) franchise = organization.franchises[0]

  user.role = franchise.role
  user.orgRole = organization.role
  user.franchiseId = franchise._id
  user.organizationId = organization._id

  user.lastLogin = {
    ip: user.ip,
    timestamp: new Date(),
    franchiseId: user.franchiseId,
    organizationId: user.organizationId,
  }

  UserService.updateOne({
    userId: user._id,
    lastLogin: user.lastLogin,
  })

  const accessToken = createJWT({ user }, ENV.JWT_EXPIRY)
  if (!refreshToken) {
    refreshToken = await createToken({
      email: user.email,
      type: "refreshToken",
    })

    refreshToken = createJWT({ token: refreshToken._id })
  }

  user.role = titleCase(user.role)

  return { accessToken, refreshToken, user }
}

module.exports.login = async (data) => {
  // Check if user exists
  const user = await UserService.getOneByEmail(data.email)

  const isCorrect = compareHash(data.password, user.password)
  if (!isCorrect) {
    throw new CustomError(errors.passwordInvalid, 400)
  }

  user.ip = data.ip

  return await loginResponse(user)
}

module.exports.register = async (data) => {
  // Check if email exists
  await UserService.checkIsEmailUnique(data.email)

  // Hash password
  data.password = hash(data.password)

  // Create User
  const user = await UserService.createOne(data)

  // Create organization
  await OrgService.createOne({
    email: data.email,
    name: data.firstName,
    users: [{ userId: user._id, role: "admin" }],
  })

  let token = await createToken({
    email: data.email,
    type: "verifyEmail",
  })

  token = createJWT({ token: token._id })

  // Send email
  sendEmail({
    to: data.email,
    subject: `Verify your email - ${ENV.APP_NAME}`,
    body: emailTemplate({
      name: user.firstName,
      button: "Verify Email",
      url: `${ENV.CLIENT_URL}/auth/verify-email?token=${token}`,
      message: `Thanks for signing up! Please verify your email address by clicking on the following button or copy and paste the following url in your browser:<br /><br /><a target="_blank" href=${ENV.CLIENT_URL}/auth/verify-email?token=${token}>${ENV.CLIENT_URL}/auth/verify-email?token=${token}</a>`,
    }),
  })

  user.ip = data.ip

  return await loginResponse(user)
}

module.exports.switchOrganization = async (data) => {
  const user = await UserService.getOne(data)

  user.lastLogin = {
    ...user.lastLogin,
    franchiseId: data.franchiseId,
    organizationId: data.organizationId,
  }

  user.ip = data.ip

  return await loginResponse(user)
}

module.exports.getProfile = async (data) => {
  const user = await UserService.getOne(data)

  user.ip = data.ip

  return await loginResponse(user)
}

module.exports.refreshToken = async (data) => {
  let token = useJWT(data.token)

  // Check if token exists
  token = await getToken({ token: token.token })

  const user = await UserService.getOneByEmail(token.email)

  user.ip = data.ip

  return await loginResponse(user, data.token)
}

module.exports.verifyEmailRequest = async (data) => {
  // Check if user exists
  const user = await UserService.getOneByEmail(data.email)

  if (user.status !== "pending") {
    throw new CustomError(errors.alreadyVerified, 400)
  }

  let token = await createToken({
    email: data.email,
    type: "verifyEmail",
  })

  token = createJWT({ token: token._id })

  // Send email
  await sendEmail({
    to: data.email,
    subject: `Verify your email - ${ENV.APP_NAME}`,
    body: emailTemplate({
      name: user.firstName,
      button: "Verify Email",
      url: `${ENV.CLIENT_URL}/auth/verify-email?token=${token}`,
      message: `Please verify your email address by clicking on the following button or copy and paste the following url in your browser:<br /><br /><a target="_blank" href=${ENV.CLIENT_URL}/auth/verify-email?token=${token}>${ENV.CLIENT_URL}/auth/verify-email?token=${token}</a>`,
    }),
  })

  return
}

module.exports.verifyEmail = async (data) => {
  let token = useJWT(data.token)

  token = await getToken({ token: token.token })

  const user = await UserService.updateOneByEmail({
    email: token.email,
    status: "active",
  })

  await deleteToken({ token: token.token })

  // Send email
  sendEmail({
    to: user.email,
    subject: `Email verified - ${ENV.APP_NAME}`,
    body: emailTemplate({
      button: "Sign in",
      name: user.firstName,
      url: `${ENV.CLIENT_URL}/auth/login`,
      message: `Your email has been verified. You can sign in to your account by clicking on the following button or copy and paste the following url in your browser:<br /><br /><a target="_blank" href=${ENV.CLIENT_URL}/auth/login>${ENV.CLIENT_URL}/auth/login</a>`,
    }),
  })

  return
}

module.exports.recoverPasswordRequest = async (data) => {
  // Check if user exists
  const user = await UserService.getOneByEmail(data.email)

  let token = await createToken({
    email: data.email,
    type: "resetPassword",
  })

  token = createJWT({ token: token._id })

  // Send email
  await sendEmail({
    to: data.email,
    subject: `Reset your password - ${ENV.APP_NAME}`,
    body: emailTemplate({
      name: user.firstName,
      button: "Reset Password",
      url: `${ENV.CLIENT_URL}/auth/recover-password?token=${token}`,
      message: `Please click on the following button or copy and paste the following url in your browser to reset your password:<br /><br /><a target="_blank" href=${ENV.CLIENT_URL}/auth/recover-password?token=${token}>${ENV.CLIENT_URL}/auth/recover-password?token=${token}</a>`,
    }),
  })
}

module.exports.recoverPassword = async (data) => {
  let token = useJWT(data.token)

  token = await getToken({ token: token.token })

  data.password = hash(data.password)

  const user = await UserService.updateOneByEmail({
    email: token.email,
    password: data.password,
  })

  await deleteToken({ token: token.token })

  // Send email
  sendEmail({
    to: user.email,
    subject: `Password Updated - ${ENV.APP_NAME}`,
    body: emailTemplate({
      button: "Sign in",
      name: user.firstName,
      url: `${ENV.CLIENT_URL}/auth/login`,
      message: `Your password has been updated successfully. If this wasn't you or is there any issue, please contact us at <a href="mailto:${ENV.APP_EMAIL}">${ENV.APP_EMAIL}</a>`,
    }),
  })
}

module.exports.checkEmail = async (data) => {
  let user = await UserService.getOneByEmail(data.email, false)

  let exists = !!user

  return { exists, user }
}

module.exports.checkToken = async (data) => {
  let token = useJWT(data.token)

  token = await getToken({ token: token.token })

  const user = await UserService.getOneByEmail(token.email)

  delete user.password

  return user
}
