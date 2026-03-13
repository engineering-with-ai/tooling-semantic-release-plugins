const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const { basename } = require("node:path");

async function verifyConditions(pluginConfig, context) {
  const { logger } = context;
  logger.log("Checking for Nexus uri, username and password");
  for (const envVar of ["NEXUS_PASSWORD", "NEXUS_URI"]) {
    if (!process.env[envVar]) {
      throw new Error(`Environment variable ${envVar} is not set`);
    }
  }
  if (!process.env.NEXUS_USERNAME) {
    logger.warn(
      `Environment variable $NEXUS_USERNAME is not set. Defaulting to admin`,
    );
  }
  // check if pluginConfig has pathToBin and repository
  if (!pluginConfig.pathToBin) {
    throw new Error("pathToBin is required");
  }
  if (!pluginConfig.repository) {
    throw new Error("repository is required");
  }
}
function publish(pluginConfig, context) {
  const {
    nextRelease: { version },
    logger,
  } = context;
  const binFile = pluginConfig.pathToBin.split("/").pop();
  const filename = binFile.split(".")[0];
  const fileWithVersion = `${filename}-${version}.bin`;
  logger.log(
    `Uploading Tagged firmware file ${pluginConfig.pathToBin}  as  ${fileWithVersion}  to ${pluginConfig.repository} 🤖`,
  );

  const formData = new FormData();
  formData.append("raw.directory", "/");
  formData.append("raw.asset1", fs.createReadStream(pluginConfig.pathToBin));
  formData.append("raw.asset1.filename", fileWithVersion);

  const url = `${process.env.NEXUS_URI}/service/rest/v1/components?repository=${pluginConfig.repository}`;
  logger.log(url);
  axios({
    method: "post",
    url: `${process.env.NEXUS_URI}/service/rest/v1/components`,
    params: {
      repository: pluginConfig.repository,
    },
    auth: {
      username: process.env.NEXUS_USERNAME || "admin",
      password: process.env.NEXUS_PASSWORD,
    },
    data: formData,
    headers: formData.getHeaders(),
  })
    .then((response) => {
      if (response.status.toString().startsWith("2")) {
        logger.log(
          `Firmware ${pluginConfig.repository}/${fileWithVersion} uploaded successfully successfully 🎉`,
        );
      }
    })
    .catch((error) => logger.error(JSON.stringify(error)));
}

module.exports = {
  verifyConditions,
  publish,
};
