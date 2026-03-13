const axios = require("axios");

async function verifyConditions(pluginConfig, context) {
  const { logger } = context;
  logger.log("Checking for Mlflow Endpoint");
  const envVar = "MLFLOW_TRACKING_URI";
  if (!process.env[envVar]) {
    throw new Error(`Environment variable ${envVar} is not set`);
  }
}
function publish(pluginConfig, context) {
  const {
    nextRelease: { version },
    logger,
  } = context;
  logger.log(
    `Setting Mlflow Model Version Tag for model ${pluginConfig.model} to ${version}  🧠`,
  );
  const url = `${process.env.MLFLOW_TRACKING_URI}/api/2.0/mlflow/model-versions/set-tag`;
  axios
    .post(url, {
      name: pluginConfig.model,
      key: "version",
      value: version,
      version: String(pluginConfig.internalModelVersion) || "1",
    })
    .then((response) => {
      if (response.status === 200) {
        logger.log("Model Version Tag set successfully 🎉");
      }
    })
    .catch((error) => logger.error(error));
}

module.exports = {
  verifyConditions,
  publish,
};
