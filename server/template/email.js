module.exports.emailTemplate = ({ name, message, url, button }) => {
  const APP_NAME = process.env.APP_NAME
  const CLIENT_URL = process.env.CLIENT_URL

  const WHITE = "#FFFFFF"
  const PRIMARY_COLOR = "#1976D2"
  const BACKGROUND_COLOR = "#1976D2"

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
        .body {
          margin: 0;
          padding: 50px;
        }
        .body-table {
          border: 0;
          width: 100%;
          border-spacing: 0;
          border-collapse: collapse;
        }
        .body-user {
          margin: 0;
          padding: 0;
        }
        .body-message {
          margin: 0;
          padding: 0;
          margin: 20px 0;
        }
        .body-button-container {
          margin-top: 40px;
        }
        .body-button {
          text-align: center;
          border-radius: 5px;
          text-decoration: none;
          color: ${PRIMARY_COLOR};
          background-color:   #f0f0f0;
          padding: 12px 20px 12px 20px;
        }
        .body-button:hover {
          color: ${PRIMARY_COLOR};
        }
        .footer {
          width: 100%;
          padding: 20px 0;
          background-color: #f0f0f0;
        }
        .footer-table {
          border: 0;
          width: 100%;
          border-spacing: 0;
          border-collapse: collapse;
        }
        .footer-website {
          margin: 0;
          display: block;
          font-size: 15px;
          font-weight: 700;
          line-height: 20px;
          font-style: normal;
          text-align: center;
          margin-bottom: 6px;
          letter-spacing: 0em;
          text-decoration: none;
          font-family: Nunito Sans;
          color:  ${PRIMARY_COLOR};
        }
        .footer-website:hover {
          color: ${PRIMARY_COLOR};
        }
        .footer-logo {
          margin: 0;
          font-size: 16px;
          font-weight: 400;
          margin-top: 10px;
          line-height: 16px;
          font-style: normal;
          text-align: center;
          letter-spacing: 0px;
          font-family: Nunito Sans;
          color:  ${PRIMARY_COLOR};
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
                    <td class="body">
                      <table role="presentation" class="body-table">
                        <tr>
                          <td style="padding: 0">
                            <h4 class="body-user">Dear ${name},</h4>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding: 0">
                            <p class="body-message">${message}</p>
                          </td>
                        </tr>
                        ${
                          button
                            ? `
                            <tr align="center">
                              <td style="padding: 0">
                                <p class="body-button-container">
                                  <a
                                    href="${url}"
                                    target="_blank"
                                    class="body-button"
                                    data-safedirecturl="${url}"
                                  >
                                    <font color="#FFFFFF">${button}</font>
                                  </a>
                                </p>
                              </td>
                            </tr>
                          `
                            : ""
                        }
                      </table>
                    </td>
                  </tr>
                  <tr align="center">
                    <td class="footer">
                      <table role="presentation" class="footer-table">
                        <tr align="center">
                          <td style="padding: 0">
                            <a
                              target="_blank"
                              href="${CLIENT_URL}"
                              class="footer-website"
                              ><font color="#393948">${CLIENT_URL}</font>
                            </a>
                          </td>
                        </tr>
                        <tr align="center">
                          <td style="padding: 0">
                            <h5 class="footer-logo">${APP_NAME}</h5>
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
