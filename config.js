require("dotenv").config();

const token = process.env.TOKEN;
const clientId = process.env.CLIENT_ID;
const maxInteractionDuration =
  Number(process.env.MAX_INTERACTION_DURATION) || 1400000;

module.exports = { token, clientId, maxInteractionDuration };
