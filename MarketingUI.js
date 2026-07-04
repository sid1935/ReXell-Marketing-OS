/* ==========================================================
   ReXell Marketing OS
   Marketing UI Service
   ========================================================== */

function openMarketingOS() {

  const template = HtmlService.createTemplateFromFile("MarketingApp");

  const html = template
    .evaluate()
    .setWidth(1400)
    .setHeight(850);

  SpreadsheetApp
    .getUi()
    .showModalDialog(
      html,
      "ReXell Marketing OS"
    );

}

/* ==========================================================
   Include HTML
   ========================================================== */

function include(filename) {

  Logger.log("Loading HTML File: " + filename);

  try {

    return HtmlService
      .createHtmlOutputFromFile(filename)
      .getContent();

  }

  catch (error) {

    Logger.log("FAILED TO LOAD: " + filename);

    throw error;

  }

}

/* ==========================================================
   Dashboard Data
   ========================================================== */

function getDashboardData() {

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  const campaignSheet =
    ss.getSheetByName("Campaigns");

  const newsSheet =
    ss.getSheetByName("News");

  const campaignData =
    campaignSheet.getDataRange().getValues();

  const newsData =
    newsSheet.getDataRange().getValues();

  let pending = 0;

  let approved = 0;

  for (let i = 1; i < campaignData.length; i++) {

    if (campaignData[i][11] == "PENDING_APPROVAL") {

      pending++;

    }

    if (campaignData[i][11] == "APPROVED") {

      approved++;

    }

  }

  let latestCampaign = {

    title: "No Campaign Generated",

    article: "",

    reason: "",

    status: "READY",

    docUrl: ""

  };

  if (campaignData.length > 1) {

    const row =
      campaignData[campaignData.length - 1];

    latestCampaign = {

      title: row[3],

      article: row[1],

      reason: row[2],

      status: row[11],

      docUrl: row[9]

    };

  }

  return {

    newsCount:
      Math.max(newsData.length - 1, 0),

    campaignCount:
      Math.max(campaignData.length - 1, 0),

    pendingCount: pending,

    approvedCount: approved,

    latestCampaign: latestCampaign

  };

}

/* ==========================================================
   Campaign Library
   ========================================================== */

function getCampaigns() {

  const ss =
    SpreadsheetApp.openById(SPREADSHEET_ID);

  const sheet =
    ss.getSheetByName("Campaigns");

  const values =
    sheet.getDataRange().getValues();

  const campaigns = [];

  for (let i = values.length - 1; i >= 1; i--) {

    campaigns.push({

      id: values[i][0],

      article: values[i][1],

      reason: values[i][2],

      name: values[i][3],

      linkedin: values[i][4],

      instagram: values[i][5],

      twitter: values[i][6],

      carousel: values[i][7],

      imagePrompt: values[i][8],

      docUrl: values[i][9],

      created: Utilities.formatDate(

        new Date(values[i][10]),

        Session.getScriptTimeZone(),

        "dd MMM yyyy HH:mm"

      ),

      status: values[i][11],

      approvedBy: values[i][12],

      imageUrl: values[i][13] || ""

    });

  }

  return campaigns;

}

/* ==========================================================
   Campaign Details
   ========================================================== */

function getCampaign(id) {

  const campaigns =
    getCampaigns();

  for (let i = 0; i < campaigns.length; i++) {

    if (campaigns[i].id == id) {

      return campaigns[i];

    }

  }

  throw new Error("Campaign not found.");

}

/* ==========================================================
   Approve Campaign
   ========================================================== */

function approveCampaign(id) {

  updateCampaignStatus(id, "APPROVED");

  markApproved(id);

  const campaign =
    getCampaign(id);

  if (campaign) {

    logCampaignApproved(

      campaign.id,

      campaign.name

    );

  }

  return {

    success: true

  };

}

/* ==========================================================
   Reject Campaign
   ========================================================== */

function rejectCampaign(id) {

  updateCampaignStatus(id, "REJECTED");

  const campaign =
    getCampaign(id);

  if (campaign) {

    logCampaignRejected(

      campaign.id,

      campaign.name

    );

  }

  return {

    success: true

  };

}

/* ==========================================================
   Regenerate Campaign
   ========================================================== */

function regenerateCampaign(id) {

  generateCampaign();

  return {

    success: true

  };

}

/* ==========================================================
   Update Campaign Status
   ========================================================== */

function updateCampaignStatus(id, status) {

  const ss =
    SpreadsheetApp.openById(SPREADSHEET_ID);

  const sheet =
    ss.getSheetByName("Campaigns");

  const data =
    sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {

    if (data[i][0] == id) {

      sheet
        .getRange(i + 1, 12)
        .setValue(status);

      sheet
        .getRange(i + 1, 13)
        .setValue(

          Session
            .getActiveUser()
            .getEmail()

        );

      break;

    }

  }

}

/* ==========================================================
   Latest Google Doc
   ========================================================== */

function getLatestCampaignDocUrl() {

  const dashboard =
    getDashboardData();

  if (!dashboard.latestCampaign) {

    throw new Error(

      "No campaign available."

    );

  }

  if (!dashboard.latestCampaign.docUrl) {

    throw new Error(

      "No Google Document found."

    );

  }

  return dashboard.latestCampaign.docUrl;

}