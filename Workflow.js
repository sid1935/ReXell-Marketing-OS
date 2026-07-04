/* ==========================================================
   ReXell Marketing OS
   Workflow Engine
   ========================================================== */

/* ==========================================================
   Workflow Stages
   ========================================================== */

const WORKFLOW = {

  TEXT_READY: "TEXT_READY",

  IMAGE_PENDING: "IMAGE_PENDING",

  IMAGE_READY: "IMAGE_READY",

  APPROVED: "APPROVED",

  SCHEDULED: "SCHEDULED",

  PUBLISHED: "PUBLISHED"

};

/* ==========================================================
   Get Workflow Stage
   ========================================================== */

function getWorkflowStage(campaignId) {

  const sheet =
    SpreadsheetApp
      .openById(SPREADSHEET_ID)
      .getSheetByName("Campaigns");

  const data =
    sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {

    if (data[i][0] == campaignId) {

      return data[i][16];

    }

  }

  return "";

}

/* ==========================================================
   Update Workflow Stage
   ========================================================== */

function updateWorkflowStage(campaignId, stage) {

  const sheet =
    SpreadsheetApp
      .openById(SPREADSHEET_ID)
      .getSheetByName("Campaigns");

  const data =
    sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {

    if (data[i][0] == campaignId) {

      sheet
        .getRange(i + 1, 17)
        .setValue(stage);

      return true;

    }

  }

  return false;

}

/* ==========================================================
   Image Generated
   ========================================================== */

function markImageGenerated(campaignId) {

  updateWorkflowStage(

    campaignId,

    WORKFLOW.IMAGE_READY

  );

  return true;

}

/* ==========================================================
   Approved
   ========================================================== */

function markApproved(campaignId) {

  updateWorkflowStage(

    campaignId,

    WORKFLOW.APPROVED

  );

  return true;

}

/* ==========================================================
   Scheduled
   ========================================================== */

function markScheduled(campaignId) {

  updateWorkflowStage(

    campaignId,

    WORKFLOW.SCHEDULED

  );

  return true;

}

/* ==========================================================
   Published
   ========================================================== */

function markPublished(campaignId) {

  updateWorkflowStage(

    campaignId,

    WORKFLOW.PUBLISHED

  );

  return true;

}

/* ==========================================================
   Workflow Summary
   ========================================================== */

function getWorkflowSummary() {

  const sheet =
    SpreadsheetApp
      .openById(SPREADSHEET_ID)
      .getSheetByName("Campaigns");

  const data =
    sheet.getDataRange().getValues();

  const summary = {

    textReady: 0,

    imagePending: 0,

    imageReady: 0,

    approved: 0,

    scheduled: 0,

    published: 0

  };

  for (let i = 1; i < data.length; i++) {

    switch (data[i][16]) {

      case WORKFLOW.TEXT_READY:

        summary.textReady++;

        break;

      case WORKFLOW.IMAGE_PENDING:

        summary.imagePending++;

        break;

      case WORKFLOW.IMAGE_READY:

        summary.imageReady++;

        break;

      case WORKFLOW.APPROVED:

        summary.approved++;

        break;

      case WORKFLOW.SCHEDULED:

        summary.scheduled++;

        break;

      case WORKFLOW.PUBLISHED:

        summary.published++;

        break;

    }

  }

  return summary;

}

/* ==========================================================
   Move To Next Stage
   ========================================================== */

function advanceWorkflow(campaignId) {

  const current = getWorkflowStage(campaignId);

  switch (current) {

    case WORKFLOW.TEXT_READY:

      markImageGenerated(campaignId);

      break;

    case WORKFLOW.IMAGE_READY:

      markApproved(campaignId);

      break;

    case WORKFLOW.APPROVED:

      markScheduled(campaignId);

      break;

    case WORKFLOW.SCHEDULED:

      markPublished(campaignId);

      break;

  }

  return getWorkflowStage(campaignId);

}