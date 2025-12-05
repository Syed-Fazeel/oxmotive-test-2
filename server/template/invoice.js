module.exports.emailTemplate = ({
  name,
  data,
  note,
  jobId,
  termsOfUse,
  privacyPolicy,
}) => {
  const APP_NAME = process.env.APP_NAME

  const WHITE = "#FFFFFF"
  const PRIMARY_COLOR = "#1976D2"
  const BACKGROUND_COLOR = "#1976D2"

  const getValue = (value) => {
    if (value.render) return value.render
    if (value.url) {
      return `<a href="${value.url}" target="_blank">${value.description}</a>`
    }

    return value.description || ""
  }

  return `<!DOCTYPE html>
  <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>${APP_NAME}</title>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
      <link
        href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;700&display=swap"
        rel="stylesheet"
      />
      <!--[if mso]>
        <noscript>
          <xml>
            <o:OfficeDocumentSettings>
              <o:PixelsPerInch>96</o:PixelsPerInch>
            </o:OfficeDocumentSettings>
          </xml>
        </noscript>
      <![endif]-->
      <style>
        body {
          margin: 0;
          padding: 0;
          font-family: "Nunito Sans", sans-serif;
        }
        .outer-table {
          border: 0;
          margin: 0;
          padding: 0;
          width: 100%;
          border-spacing: 0;
          border-collapse: collapse;
          background-color: ${WHITE};
        }
        .table {
          border: 0;
          margin: 0;
          padding: 0;
          width: 100%;
          max-width: 500px;
          border-spacing: 0;
          border-collapse: collapse;
          background-color: ${WHITE};
        }
        .table-body {
          margin: 0;
          padding: 0;
          border: none;
        }
        .header {
          margin: 0;
          padding: 0;
          width: 100%;
          height: 95px;
          background-color: ${BACKGROUND_COLOR};
        }
        .header-text {
          margin: 0;
          font-size: 2em;
          color: ${WHITE};
        }
        .user {
          padding: 0;
          margin: 24px 0 8px 0;
        }
        .message {
          margin: 0;
          padding: 0;
        }
        .data-row {
          margin: 0;
          padding: 0;
        }
        .data-row-title {
          border-bottom: 1px solid #202020;
        }
        .data-row-flex {
          margin: 0;
          width:100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .data-row-heading {
          display:inline-block;
          width: 40%;
          font-size: 14px;
          font-weight: bold;
          text-align: left;
        }
        .data-row-description {
          display:inline-block;
          width: 60%;
          font-size: 14px;
          text-align: right;
        }
        .ending-row {
          border-top: 1px solid #202020;
        }
        .footer {
          width: 100%;
          padding: 20px 0;
        }
        .footer-table {
          border: 0;
          width: 100%;
          border-spacing: 0;
          border-collapse: collapse;
        }
        .footer-action {
          margin: 0;
          font-size: 12px;
          font-weight: 400;
          line-height: 16px;
          font-style: normal;
          text-align: center;
          letter-spacing: 0em;
          text-decoration: none;
          color: ${PRIMARY_COLOR};
          font-family: Nunito Sans;
        }
        .footer-action:hover,
        .footer-action:active,
        .footer-action:visited {
          color: ${PRIMARY_COLOR};
        }
      </style>
    </head>
    <body>
      <table role="presentation" class="outer-table">
        <tbody>
          <tr align="center">
            <td>
              <table role="presentation" class="table">
                <tbody class="table-body">
                  <tr class="header" align="center">
                    <td class="header-text">${APP_NAME}</td>
                  </tr>
                  <tr>
                    <td>
                      <h4 class="user">Dear ${name},</h4>
                      <p class="message">Here is your invoice for your order: <b>${jobId}</b></p>
                    </td>
                  </tr>
                  ${data
                    .map((section) => {
                      let res = `
                      <tr class="data-row">
                        <td>
                          <h3 class="data-row-title">${section.title}</h3>
                        </td>
                      </tr>
                    `
                      section.values.forEach((value) => {
                        res += `
                        <tr class="data-row">
                          <td class="data-row-flex">
                            <span class="data-row-heading">${value.text}</span>
                            <span class="data-row-description">${getValue(
                              value
                            )}</span>
                          </td>
                        </tr>
                      `
                      })
                      return res
                    })
                    .join("")}

                  ${
                    note
                      ? `
                      <tr class="ending-row">
                        <td>
                          <p class="ending-row-text"><b>Note:</b> ${note}</p>
                        </td>
                      </tr>
                      `
                      : ""
                  }

                  <tr align="center">
                    <td class="footer">
                      <table role="presentation" class="footer-table">
                        <tr align="center">
                          <td style="padding: 0">
                            <div>
                              <a
                                target="_blank"
                                class="footer-action"
                                href="${privacyPolicy}"
                              >
                                Privacy Policy
                              </a>
                              <span class="footer-action"> | </span>
                              <a
                                target="_blank"
                                class="footer-action"
                                href="${termsOfUse}"
                              >
                                Terms of Service
                              </a>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    </body>
  </html>
`
}
