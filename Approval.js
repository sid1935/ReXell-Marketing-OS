function approveCampaign(id) {

  return updateCampaignStatus(id, "APPROVED");

}

function rejectCampaign(id) {

  return updateCampaignStatus(id, "REJECTED");

}

function regenerateCampaign(id) {

  generateCampaign();

  return {

    success: true,

    message: "Campaign regenerated."

  };

}

function updateCampaignStatus(id, status) {

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  const sheet = ss.getSheetByName("Campaigns");

  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {

    if (data[i][0] == id) {

      sheet.getRange(i + 1, 12).setValue(status);

      sheet.getRange(i + 1, 13).setValue(Session.getActiveUser().getEmail());

      return {

        success: true,

        status: status

      };

    }

  }

  return {

    success: false,

    message: "Campaign not found."

  };

}