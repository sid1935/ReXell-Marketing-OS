function generatePrompt() {

  // Open Spreadsheet
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);

  // Open Sheets
  const newsSheet = spreadsheet.getSheetByName("News");
  const promptSheet = spreadsheet.getSheetByName("Prompt");

  // Read all data
  const data = newsSheet.getDataRange().getValues();

  // Ignore header row
  const rows = data.slice(1);

  // Store only NEW articles
  let newsList = [];

  rows.forEach(row => {

    const status = row[3];   // Column D = Status

    if(status === "NEW"){

      newsList.push(row[1]); // Column B = Title

    }

  });

  // Build Prompt
  let prompt =
`You are the Head of Marketing at ReXell.

ReXell is an AI + Blockchain ticketing platform.

Today's News:

`;

  newsList.forEach((title,index)=>{

    prompt += `${index+1}. ${title}\n`;

  });

 prompt += `

Your Tasks

1. Review all the news headlines.

2. Select ONLY ONE news headline that gives ReXell the biggest marketing opportunity.

3. Explain why you selected it.

4. Create a complete marketing campaign.

Return your answer using EXACTLY these headings:

Campaign Name:

Why it Matters:

LinkedIn:

Instagram:

Twitter/X:

Carousel:

Canva Prompt:

Important:
- Be educational, not salesy.
- Mention ReXell naturally.
- Focus on solving ticket fraud, scalping, and fake tickets.

`;

  // Clear old prompt
  promptSheet.clear();

  // Write new prompt
  promptSheet.getRange(1,1).setValue(prompt);

}