/* ==========================================================
   ReXell Marketing OS
   Activity Log Service
   ========================================================== */

const ACTIVITY_LOG_SHEET = "Activity Log";

/* ==========================================================
   Get / Create Activity Log Sheet
   ========================================================== */

function getActivityLogSheet() {

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  let sheet = ss.getSheetByName(ACTIVITY_LOG_SHEET);

  if (!sheet) {

    sheet = ss.insertSheet(ACTIVITY_LOG_SHEET);

    sheet.appendRow([

      "Timestamp",
      "Campaign ID",
      "Campaign Name",
      "Activity",
      "User",
      "Workflow Stage"

    ]);

  }

  return sheet;

}

/* ==========================================================
   Write Activity
   ========================================================== */

function logActivity(

  campaignId,

  campaignName,

  activity,

  workflowStage

) {

  const sheet = getActivityLogSheet();

  let user = "System";

  try {

    user = Session.getActiveUser().getEmail();

    if (!user) {

      user = "System";

    }

  }

  catch (e) {

    user = "System";

  }

  sheet.appendRow([

    new Date(),

    campaignId,

    campaignName,

    activity,

    user,

    workflowStage

  ]);

}

/* ==========================================================
   Read Activity
   ========================================================== */

function getActivityLog() {

  const sheet = getActivityLogSheet();

  const data = sheet.getDataRange().getValues();

  const activities = [];

  for (let i = data.length - 1; i >= 1; i--) {

    activities.push({

      timestamp: Utilities.formatDate(

        new Date(data[i][0]),

        Session.getScriptTimeZone(),

        "dd MMM yyyy HH:mm"

      ),

      campaignId: data[i][1],

      campaignName: data[i][2],

      activity: data[i][3],

      user: data[i][4],

      workflow: data[i][5]

    });

  }

  return activities;

}

/* ==========================================================
   Campaign Generated
   ========================================================== */

function logCampaignGenerated(campaignId, campaignName) {

  logActivity(

    campaignId,

    campaignName,

    "Campaign Generated",

    "TEXT_READY"

  );

}

/* ==========================================================
   Campaign Approved
   ========================================================== */

function logCampaignApproved(campaignId, campaignName) {

  logActivity(

    campaignId,

    campaignName,

    "Campaign Approved",

    "APPROVED"

  );

}

/* ==========================================================
   Campaign Rejected
   ========================================================== */

function logCampaignRejected(campaignId, campaignName) {

  logActivity(

    campaignId,

    campaignName,

    "Campaign Rejected",

    "REJECTED"

  );

}

/* ==========================================================
   Image Generated
   ========================================================== */

function logImageGenerated(campaignId, campaignName) {

  logActivity(

    campaignId,

    campaignName,

    "AI Image Generated",

    "IMAGE_READY"

  );

}

/* ==========================================================
   Campaign Scheduled
   ========================================================== */

function logCampaignScheduled(campaignId, campaignName) {

  logActivity(

    campaignId,

    campaignName,

    "Campaign Scheduled",

    "SCHEDULED"

  );

}

/* ==========================================================
   Campaign Published
   ========================================================== */

function logCampaignPublished(campaignId, campaignName) {

  logActivity(

    campaignId,

    campaignName,

    "Campaign Published",

    "PUBLISHED"

  );

}

/* ==========================================================
   Settings Updated
   ========================================================== */

function logSettingsUpdated() {

  logActivity(

    "",

    "",

    "Settings Updated",

    ""

  );

}

/* ==========================================================
   Generic Workflow Change
   ========================================================== */

function logWorkflowChange(

  campaignId,

  campaignName,

  stage

) {

  logActivity(

    campaignId,

    campaignName,

    "Workflow Changed",

    stage

  );

}