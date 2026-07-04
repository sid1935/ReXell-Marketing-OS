function processGeminiResponse() {

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);

  const outputSheet = spreadsheet.getSheetByName("AI Output");

  const response = outputSheet
    .getRange(1, 1, outputSheet.getLastRow(), 1)
    .getValues()
    .flat()
    .join("\n");

  const campaignName = extractSection(response, "Campaign Name:", "Why it Matters:");
  const whyItMatters = extractSection(response, "Why it Matters:", "LinkedIn:");
  const linkedIn = extractSection(response, "LinkedIn:", "Instagram:");
  const instagram = extractSection(response, "Instagram:", "Twitter/X:");
  const twitter = extractSection(response, "Twitter/X:", "Carousel:");
  const carousel = extractSection(response, "Carousel:", "Canva Prompt:");
  const canva = extractSection(response, "Canva Prompt:", null);

  const campaign = {
    campaignName,
    whyItMatters,
    linkedIn,
    instagram,
    twitter,
    carousel,
    canva
  };

  // Create Google Doc
  campaign.docUrl = createCampaignDoc(campaign);

  // Save campaign
  saveCampaign(campaign);

}

function extractSection(text, start, end) {

  const startIndex = text.indexOf(start);

  if (startIndex === -1) return "";

  let section = text.substring(startIndex + start.length);

  if (end) {

    const endIndex = section.indexOf(end);

    if (endIndex !== -1) {
      section = section.substring(0, endIndex);
    }

  }

  return section.trim();

}