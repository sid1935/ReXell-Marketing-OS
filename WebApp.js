/* ==========================================================
   ReXell Marketing OS
   Web App Entry Point
========================================================== */

function doGet() {

  return HtmlService
    .createTemplateFromFile("MarketingApp")
    .evaluate()
    .setTitle("ReXell Marketing OS");

}