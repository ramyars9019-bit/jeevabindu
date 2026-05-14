const admin = require("firebase-admin");
const { onValueCreated } = require("firebase-functions/v2/database");
const { logger } = require("firebase-functions");

admin.initializeApp();

const db = admin.database();
const messaging = admin.messaging();
const DONATION_COOLDOWN_DAYS = 90;

function isEligible(lastDonationDate) {
  if (!lastDonationDate) return true;

  const lastDonation = new Date(lastDonationDate);
  if (Number.isNaN(lastDonation.getTime())) return true;

  const nextEligible = new Date(lastDonation);
  nextEligible.setDate(nextEligible.getDate() + DONATION_COOLDOWN_DAYS);
  return Date.now() >= nextEligible.getTime();
}

function chunk(items, size) {
  const chunks = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}

exports.sendEmergencyAlert = onValueCreated("/alerts/{town}/{alertId}", async (event) => {
  const alert = event.data.val();
  const { town, alertId } = event.params;

  if (!alert || alert.status !== "open") {
    logger.info("Skipping alert because it is missing or not open", { town, alertId });
    return;
  }

  const donorsSnapshot = await db.ref("donors").once("value");
  const tokens = [];

  donorsSnapshot.forEach((child) => {
    const donor = child.val();
    const matchesAlert =
      donor &&
      donor.verified === true &&
      donor.available === true &&
      donor.bloodGroup === alert.bloodGroup &&
      donor.town === town &&
      donor.fcmToken &&
      isEligible(donor.lastDonationDate);

    if (matchesAlert) {
      tokens.push(donor.fcmToken);
    }
  });

  if (tokens.length === 0) {
    await event.data.ref.child("notificationStatus").set("no_matching_donors");
    logger.info("No matching donor tokens found", { town, alertId, bloodGroup: alert.bloodGroup });
    return;
  }

  const title = `Urgent ${alert.bloodGroup} blood needed`;
  const body = `${alert.hospitalName} needs help in ${town}. Tap I'm Coming if you can donate.`;

  let successCount = 0;
  let failureCount = 0;

  for (const tokenBatch of chunk(tokens, 500)) {
    const response = await messaging.sendEachForMulticast({
      tokens: tokenBatch,
      notification: { title, body },
      data: {
        type: "emergency_alert",
        alertId,
        town,
        bloodGroup: alert.bloodGroup,
        hospitalName: alert.hospitalName,
        urgencyLevel: alert.urgencyLevel || "urgent"
      },
      android: {
        priority: "high",
        notification: {
          channelId: "emergency_alerts",
          color: "#C0392B"
        }
      }
    });

    successCount += response.successCount;
    failureCount += response.failureCount;
  }

  await event.data.ref.update({
    notificationStatus: "sent",
    notificationSuccessCount: successCount,
    notificationFailureCount: failureCount,
    notifiedAt: admin.database.ServerValue.TIMESTAMP
  });

  logger.info("Emergency alert notification sent", { town, alertId, successCount, failureCount });
});

exports.markAlertResponded = onValueCreated("/responses/{alertId}/{uid}", async (event) => {
  const response = event.data.val();
  const { alertId, uid } = event.params;

  if (!response || response.status !== "coming") {
    logger.info("Skipping response because status is not coming", { alertId, uid });
    return;
  }

  const alertsSnapshot = await db.ref("alerts").once("value");
  let alertRef = null;

  alertsSnapshot.forEach((townSnapshot) => {
    if (townSnapshot.child(alertId).exists()) {
      alertRef = townSnapshot.child(alertId).ref;
    }
  });

  if (!alertRef) {
    logger.warn("Could not find alert for response", { alertId, uid });
    return;
  }

  await alertRef.update({
    status: "responded",
    respondedBy: uid,
    respondedAt: admin.database.ServerValue.TIMESTAMP
  });

  logger.info("Alert marked as responded", { alertId, uid });
});
