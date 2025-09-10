/**
 * Import function triggers from their respective submodules:
 *
 * const { onCall } = require("firebase-functions/v2/https");
 * const { onDocumentWritten } = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const {setGlobalOptions} = require("firebase-functions");
const {onRequest, onCall} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

// Optional: set global limits for all functions
setGlobalOptions({maxInstances: 10});

// Example HTTP function
exports.helloWorld = onRequest((req, res) => {
  logger.info("Hello logs!", {structuredData: true});
  res.send("Hello from Firebase Cloud Functions!");
});

// Example callable function (can be called from client SDK)
exports.pingAI = onCall((data, context) => {
  const name = (data && data.name) || "friend";
  return {
    ok: true,
    message: `Hello ${name}! Your Firebase Cloud Function is alive ✅`,
    serverTime: new Date().toISOString(),
  };
});
