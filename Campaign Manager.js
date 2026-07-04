function createCampaign(campaign) {

  Logger.log("Creating Google Doc...");

  // Create Google Doc
  campaign.docUrl = createCampaignDoc(campaign);

  Logger.log("Google Doc Created.");

  Logger.log("Saving Campaign...");

  // Save Campaign
  saveCampaign(campaign);

  Logger.log("Campaign Saved.");

  Logger.log("Updating News...");

  // Update News Status
  updateSelectedNews(campaign);

  Logger.log("News Updated.");

  return campaign;

}

function updateSelectedNews(campaign) {

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);

  const sheet = spreadsheet.getSheetByName("News");

  const data = sheet.getDataRange().getValues();

  const selectedTitle = campaign.selectedArticle.title;

  for (let i = 1; i < data.length; i++) {

    if (data[i][1] == selectedTitle) {

      sheet.getRange(i + 1, 4).setValue("USED");

      break;

    }

  }

}

/* ==========================================================
   CAMPAIGN LIBRARY API
========================================================== */

function getCampaigns() {

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);

  const sheet = spreadsheet.getSheetByName("Campaigns");

  const data = sheet.getDataRange().getValues();

  const campaigns = [];

  for (let i = 1; i < data.length; i++) {

    campaigns.push({

      id: data[i][0],

      article: data[i][1],

      reason: data[i][2],

      name: data[i][3],

      linkedin: data[i][4],

      instagram: data[i][5],

      twitter: data[i][6],

      carousel: data[i][7],

      imagePrompt: data[i][8],

      docUrl: data[i][9],

      createdOn: data[i][10],

      status: data[i][11],

      approvedBy: data[i][12]

    });

  }

  campaigns.reverse();

  return campaigns;

}