/* ==========================================================
   ReXell Marketing OS
   OpenRouter Image Service
========================================================== */

const OPENROUTER_IMAGE_MODEL = "openai/gpt-image-1";

/* ==========================================================
   Generate Image For Campaign
========================================================== */

function generateImageForCampaign(id) {

  Logger.log("================================");
  Logger.log("Campaign ID: " + id);
  Logger.log("================================");

  const campaign = getCampaign(id);

  if (!campaign) {

    return {

      success: false,

      message: "Campaign not found."

    };

  }

  if (!campaign.imagePrompt) {

    return {

      success: false,

      message: "Image prompt not found."

    };

  }

  Logger.log("========== IMAGE PROMPT ==========");
  Logger.log(campaign.imagePrompt);

  const imageUrl =
    generateImage(campaign.imagePrompt);

  saveCampaignImage(id, imageUrl);

  /* ==========================================================
     Workflow
     ========================================================== */

  if (typeof markImageGenerated === "function") {

    markImageGenerated(id);

  }

  /* ==========================================================
     Activity Log
     ========================================================== */

  if (typeof logImageGenerated === "function") {

    logImageGenerated(

      campaign.id,

      campaign.name

    );

  }

  return {

    success: true,

    imageUrl: imageUrl

  };

}

/* ==========================================================
   Generate Image Using OpenRouter
========================================================== */

function generateImage(prompt) {

  const url =
    "https://openrouter.ai/api/v1/images";

  const payload = {

    model: OPENROUTER_IMAGE_MODEL,

    prompt: prompt,

    quality: "high",

    output_format: "png",

    background: "transparent",

    n: 1

  };

  const options = {

    method: "post",

    contentType: "application/json",

    headers: {

      Authorization:
        "Bearer " + OPENROUTER_API_KEY,

      "HTTP-Referer":
        "https://rexell.ai",

      "X-OpenRouter-Title":
        "ReXell Marketing OS"

    },

    payload: JSON.stringify(payload),

    muteHttpExceptions: true

  };

  const response =
    UrlFetchApp.fetch(url, options);

  const status =
    response.getResponseCode();

  const body =
    response.getContentText();

  Logger.log(body);

  if (status !== 200) {

    throw new Error(

      "OpenRouter Image Error (" +

      status +

      ")\n\n" +

      body

    );

  }

  const json =
    JSON.parse(body);

  if (

    !json.data ||

    json.data.length === 0 ||

    !json.data[0].b64_json

  ) {

    throw new Error(

      "No image returned."

    );

  }

  const imageBytes =
    Utilities.base64Decode(

      json.data[0].b64_json

    );

  const blob =
    Utilities.newBlob(

      imageBytes,

      "image/png",

      "campaign-image.png"

    );

  const folder =
    getImageFolder();

  const file =
    folder.createFile(blob);

  file.setSharing(

    DriveApp.Access.ANYONE_WITH_LINK,

    DriveApp.Permission.VIEW

  );

  return "https://drive.google.com/uc?export=view&id=" + file.getId();

}

/* ==========================================================
   Image Folder
========================================================== */

function getImageFolder() {

  const folderName =
    "ReXell Campaign Images";

  const folders =
    DriveApp.getFoldersByName(folderName);

  if (folders.hasNext()) {

    return folders.next();

  }

  return DriveApp.createFolder(folderName);

}

/* ==========================================================
   Save Image URL
========================================================== */

function saveCampaignImage(id, imageUrl) {

  const spreadsheet =
    SpreadsheetApp.openById(SPREADSHEET_ID);

  const sheet =
    spreadsheet.getSheetByName("Campaigns");

  const data =
    sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {

    if (data[i][0] == id) {

      sheet
        .getRange(i + 1, 14)
        .setValue(imageUrl);

      return;

    }

  }

}