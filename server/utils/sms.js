const ENV = process.env

const client = require("twilio")(ENV.TWILIO_ACCOUNT_SID, ENV.TWILIO_AUTH_TOKEN)

const { CustomError } = require("./customError")

function sendSMS({ to, body, from = ENV.TWILIO_NUMBER }) {
  if (!body) throw new CustomError("Body is required")
  if (!to) throw new CustomError("Recipient is required")

  return client.messages.create({
    to,
    body,
    from,
  })
}

module.exports.sendSMS = sendSMS
