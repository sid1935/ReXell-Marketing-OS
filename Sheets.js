function saveNewsToSheet() {

  // Fetch latest news
  const news = fetchNews();

  Logger.log(news.length);

  // Open spreadsheet
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);

  // Open News sheet
  const sheet = spreadsheet.getSheetByName("News");

  Logger.log(sheet.getName());

  // Read all existing titles
let existingTitles = [];

if (sheet.getLastRow() > 1) {

  existingTitles = sheet
    .getRange(2, 2, sheet.getLastRow() - 1, 1)
    .getValues()
    .flat();

}

  // Save only new articles
  news.slice(0, 5).forEach(item => {

    const title = item.getChildText("title");

    if (existingTitles.includes(title)) {
      return;
    }

    sheet.appendRow([
      new Date(),
      title,
      item.getChildText("link"),
      "NEW",
      ""
    ]);

  });

}