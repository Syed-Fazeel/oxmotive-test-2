const ENV = process.env

const { getS3Url, getS3UploadUrl } = require("../../../utils/aws")

module.exports.getUploadUrl = async ({ fileType, mimeType, folder }) => {
  let bucket = ENV.AWS_BUCKET
  let key = `${Date.now()}.${mimeType.split("/")[1]}`

  if (!folder) folder = "jobs"

  if (fileType === "video") key = `${folder}/videos/` + key
  else key = `${folder}/images/` + key

  const downloadUrl = getS3Url(key, bucket, 86400)
  const uploadUrl = getS3UploadUrl(key, bucket, mimeType)

  const response = {
    key,
    bucket,
    uploadUrl,
    downloadUrl,
  }

  return response
}
