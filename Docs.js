function createCampaignDoc(campaign) {

  const doc = DocumentApp.create(campaign.campaign.name);

  const body = doc.getBody();

  body.appendParagraph("ReXell Marketing Campaign")
      .setHeading(DocumentApp.ParagraphHeading.TITLE);

  body.appendParagraph("");

  body.appendParagraph("Campaign Name")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  body.appendParagraph(campaign.campaign.name);

  body.appendParagraph("");

  body.appendParagraph("Selected Article")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  body.appendParagraph(campaign.selectedArticle.title);

  body.appendParagraph("");

  body.appendParagraph("Why AI Selected This")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  body.appendParagraph(campaign.selectedArticle.reason);

  body.appendParagraph("");

  body.appendParagraph("LinkedIn")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  body.appendParagraph(campaign.campaign.linkedin);

  body.appendParagraph("");

  body.appendParagraph("Instagram")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  body.appendParagraph(campaign.campaign.instagram);

  body.appendParagraph("");

  body.appendParagraph("Twitter / X")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  body.appendParagraph(campaign.campaign.twitter);

  body.appendParagraph("");

  body.appendParagraph("Carousel")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  campaign.campaign.carousel.forEach(function(slide, index) {

    body.appendParagraph("Slide " + (index + 1));

    body.appendParagraph(slide);

    body.appendParagraph("");

  });

  body.appendParagraph("Image Prompt")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  body.appendParagraph(campaign.creative.imagePrompt);

  body.appendParagraph("");

  body.appendParagraph("Hashtags")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  body.appendParagraph(campaign.creative.hashtags.join(" "));

  body.appendParagraph("");

  body.appendParagraph("Call To Action")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  body.appendParagraph(campaign.creative.cta);

  doc.saveAndClose();

  return doc.getUrl();

}