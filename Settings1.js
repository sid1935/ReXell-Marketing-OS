/* ==========================================================
   ReXell Marketing OS
   Settings Service
   ========================================================== */

const SETTINGS_SHEET = "Settings";

/* ==========================================================
   Get Settings
   ========================================================== */

function getSettings() {

  const sheet = getSettingsSheet();

  const values = sheet.getDataRange().getValues();

  const settings = {};

  for (let i = 1; i < values.length; i++) {

    settings[values[i][0]] = values[i][1];

  }

  return {

    geminiApiKey: settings.geminiApiKey || "",

    openRouterApiKey: settings.openRouterApiKey || "",

    newsApiKey: settings.newsApiKey || "",

    linkedinToken: settings.linkedinToken || "",

    instagramToken: settings.instagramToken || "",

    twitterToken: settings.twitterToken || "",

    companyName: settings.companyName || "",

    website: settings.website || "",

    brandTone: settings.brandTone || "",

    industry: settings.industry || "",

    publishTime: settings.publishTime || "",

    autoApproval: settings.autoApproval === "true",

    autoPublish: settings.autoPublish === "true"

  };

}

/* ==========================================================
   Save Settings
   ========================================================== */

function saveSettings(settings) {

  const sheet = getSettingsSheet();

  sheet.clear();

  sheet.appendRow(["Key", "Value"]);

  sheet.appendRow(["geminiApiKey", settings.geminiApiKey]);
  sheet.appendRow(["openRouterApiKey", settings.openRouterApiKey]);
  sheet.appendRow(["newsApiKey", settings.newsApiKey]);

  sheet.appendRow(["linkedinToken", settings.linkedinToken]);
  sheet.appendRow(["instagramToken", settings.instagramToken]);
  sheet.appendRow(["twitterToken", settings.twitterToken]);

  sheet.appendRow(["companyName", settings.companyName]);
  sheet.appendRow(["website", settings.website]);
  sheet.appendRow(["brandTone", settings.brandTone]);
  sheet.appendRow(["industry", settings.industry]);

  sheet.appendRow(["publishTime", settings.publishTime]);

  sheet.appendRow(["autoApproval", settings.autoApproval]);
  sheet.appendRow(["autoPublish", settings.autoPublish]);

  return true;

}

/* ==========================================================
   Get / Create Settings Sheet
   ========================================================== */

function getSettingsSheet() {

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  let sheet = ss.getSheetByName(SETTINGS_SHEET);

  if (!sheet) {

    sheet = ss.insertSheet(SETTINGS_SHEET);

    sheet.appendRow(["Key", "Value"]);

  }

  return sheet;

}