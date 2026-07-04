/* ==========================================================
   ReXell Marketing OS
   Campaign Storage Service
   ========================================================== */

function saveCampaign(campaign) {

  const spreadsheet =
    SpreadsheetApp.openById(SPREADSHEET_ID);

  const sheet =
    spreadsheet.getSheetByName("Campaigns");

  /* ==========================================================
     Generate Campaign ID
     ========================================================== */

  const campaignId =
    "CMP-" +
    Utilities.formatString(
      "%03d",
      sheet.getLastRow()
    );

  /* ==========================================================
     Convert Carousel
     ========================================================== */

  const carouselText =
    campaign.campaign.carousel.join("\n\n");

  /* ==========================================================
     Save Campaign
     ========================================================== */

  sheet.appendRow([

    // A
    campaignId,

    // B
    campaign.selectedArticle.title,

    // C
    campaign.selectedArticle.reason,

    // D
    campaign.campaign.name,

    // E
    campaign.campaign.linkedin,

    // F
    campaign.campaign.instagram,

    // G
    campaign.campaign.twitter,

    // H
    carouselText,

    // I
    campaign.creative.imagePrompt,

    // J
    campaign.docUrl,

    // K
    new Date(),

    // L
    "PENDING_APPROVAL",

    // M
    "",

    // N
    "",

    // O
    "",

    // P
    "",

    // Q
    "TEXT_READY"

  ]);

  /* ==========================================================
     Activity Log
     ========================================================== */

  if (typeof logCampaignGenerated === "function") {

    logCampaignGenerated(

      campaignId,

      campaign.campaign.name

    );

  }

}