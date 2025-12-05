const client = require("@sendgrid/mail")

const { CustomError } = require("./customError")

const ENV = process.env
client.setApiKey(ENV.EMAIL_API_KEY)

module.exports.sendEmail = async ({ to, subject, body }) => {
  if (!body) throw new CustomError("Body is required")
  if (!to) throw new CustomError("Recipient is required")
  if (!subject) throw new CustomError("Subject is required")

  const message = {
    subject,
    html: body,
    from: ENV.EMAIL_FROM,
    to: Array.isArray(to) ? to.join(",") : to,
  }

  client
    .send(message)
    .then(() => console.info("[EMAIL]", "Mail sent successfully"))
    .catch((error) => console.error("[EMAIL]", error.response.body))
}
