/* ==========================================================
   ReXell Marketing OS
   Scheduler Service
   ========================================================== */

/* ==========================================================
   Schedule Campaign
   ========================================================== */

function scheduleCampaign(id, scheduleDate) {

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName("Campaigns");

  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {

    if (data[i][0] == id) {

      // Column R - Scheduled DateTime
      sheet.getRange(i + 1, 18).setValue(scheduleDate);

      // Column Q - Workflow Stage
      sheet.getRange(i + 1, 17).setValue("SCHEDULED");

      if (typeof logCampaignScheduled === "function") {

        logCampaignScheduled(
          id,
          data[i][3]
        );

      }

      return {
        success: true
      };

    }

  }

  throw new Error("Campaign not found.");

}

/* ==========================================================
   Publish Immediately
   ========================================================== */

function publishCampaignNow(id) {

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName("Campaigns");

  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {

    if (data[i][0] == id) {

      // Published Date
      sheet.getRange(i + 1, 15).setValue(new Date());

      // Published By
      sheet.getRange(i + 1, 16).setValue(
        Session.getActiveUser().getEmail()
      );

      // Workflow
      sheet.getRange(i + 1, 17).setValue("PUBLISHED");

      if (typeof logCampaignPublished === "function") {

        logCampaignPublished(
          id,
          data[i][3]
        );

      }

      return {
        success: true
      };

    }

  }

  throw new Error("Campaign not found.");

}