const { formatMesaage } = require("./helpers")

/**
 * Returns response object
 * @param {string} message Response message
 * @param {*} data Data to be returned
 * @param {boolean} success Status of the request
 */

function CustomResponse(message, data, success) {
  let pagination

  if (data) {
    pagination = {
      page: data.page,
      limit: data.limit,
      totalData: data.totalData,
      totalPages: data.totalPages,
    }

    if (data.response) data = data.response
  }

  return {
    message: formatMesaage(message),
    success: success == null ? true : success,
    data: data || null,
    ...(pagination && pagination.page && { pagination }),
  }
}

module.exports = {
  CustomResponse,
}
