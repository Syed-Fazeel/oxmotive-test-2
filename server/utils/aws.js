const ENV = process.env

const AWS = require("aws-sdk")

const s3 = new AWS.S3({
  region: ENV.AWS_REGION,
  signatureVersion: "v4",
  accessKeyId: ENV.AWS_ACCESS_KEY,
  secretAccessKey: ENV.AWS_SECRET_KEY,
})

module.exports.checkS3FileExists = async (key, bucket) => {
  try {
    await s3.headObject({ Key: key, Bucket: bucket }).promise()
    return true
  } catch (error) {
    if (error.code === "NotFound") return false
    throw error
  }
}

module.exports.getS3Url = (key, bucket, expiry = 60 * 60) => {
  if (!key || !bucket) return ""

  return s3.getSignedUrl("getObject", {
    Key: key,
    Bucket: bucket,
    Expires: expiry,
  })
}

module.exports.getS3File = async (key, bucket) => {
  // this will return fileData and we can use fileData.body
  return new Promise((resolve, reject) => {
    s3.getObject(
      {
        Bucket: bucket,
        Key: key,
      },
      (err, data) => {
        if (err) return reject(err)
        else return resolve(data)
      }
    )
  })
}

module.exports.getS3UploadUrl = (key, bucket, fileType, expiry = 60 * 60) => {
  if (!key || !bucket || !fileType) return ""

  const url = s3.getSignedUrl("putObject", {
    Key: key,
    Bucket: bucket,
    Expires: expiry,
    ContentType: fileType,
  })

  return url
}

module.exports.uploadFileS3 = async ({ key, bucket, file, fileType }) => {
  const data = {
    Key: key,
    Bucket: bucket,
    ContentType: fileType,
    CacheControl: "no-cache",
    Body: Buffer.from(file, "base64"),
  }
  await s3.putObject(data).promise()

  return this.getS3Url(key, bucket)
}

module.exports.resetUrlExpiration = (url, expiry = 60 * 60) => {
  if (!url) return ""

  let key
  let bucket

  if (typeof url === "string") {
    key = url.split("?")[0].split(".com/")[1]
    bucket = ENV.AWS_BUCKET
  } else if (url.key && url.bucket) {
    key = url.key
    bucket = url.bucket
  }

  return this.getS3Url(key, bucket, expiry)
}
