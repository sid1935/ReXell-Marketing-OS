function onOpen() {

  SpreadsheetApp.getUi()
    .createMenu("🎫 ReXell AI")

    .addItem("🚀 Open Marketing OS", "openMarketingOS")

    .addSeparator()

    .addItem("📰 Fetch Latest News", "saveNewsToSheet")

    .addItem("🚀 Generate Campaign", "generateCampaign")

    .addSeparator()

    .addItem("✅ Approval Center", "openApprovalCenter")

    .addToUi();

}