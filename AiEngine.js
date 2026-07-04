function generateCampaign() {

  try {

    Logger.log("Step 1: Fetching latest news...");
    const news = getLatestNews();

    Logger.log("Step 2: Building prompt...");
    const prompt = buildPrompt(news);

    Logger.log("Step 3: Calling AI...");
    const campaign = callAI(prompt);

    Logger.log("Step 4: Saving campaign...");
    createCampaign(campaign);

    Logger.log("Campaign created successfully!");

    return {

      success: true,

      message: "Campaign generated successfully."

    };

  }

  catch (error) {

    Logger.log(error);

    return {

      success: false,

      message: error.toString()

    };

  }

}

/* ==========================================================
   NEWS
========================================================== */

function getLatestNews() {

  const rssItems = fetchNews();

  const articles = [];

  rssItems.slice(0, 10).forEach(item => {

    articles.push({

      title: item.getChildText("title"),

      link: item.getChildText("link"),

      published: item.getChildText("pubDate"),

      source: "Google News"

    });

  });

  return articles;

}

/* ==========================================================
   PROMPT
========================================================== */

function buildPrompt(news) {

  let prompt = `
You are the Chief Marketing Officer of ReXell.

ReXell is a blockchain-powered ticketing platform that prevents ticket scalping, fake tickets and fraud.

Below are today's news articles.

Your task:

1. Read all the news.
2. Choose ONLY ONE article that has the biggest marketing opportunity.
3. Explain why.
4. Create a complete marketing campaign.

Return ONLY valid JSON.

News:

`;

  news.forEach((article, index) => {

    prompt += `
${index + 1}.

Title: ${article.title}

Link: ${article.link}

`;

  });

  prompt += `

Return ONLY this JSON:

{

"selectedArticle":{

"title":"",

"reason":""

},

"campaign":{

"name":"",

"linkedin":"",

"instagram":"",

"twitter":"",

"carousel":[

"",

"",

"",

"",

""

]

},

"creative":{

"imagePrompt":"",

"hashtags":[

"",

"",

""

],

"cta":""

}

}

ONLY JSON.

NO MARKDOWN.

NO EXPLANATIONS.

`;

  return prompt;

}

/* ==========================================================
   TESTS
========================================================== */

function testNews() {

  Logger.log(

    getLatestNews()

  );

}

function testPrompt() {

  Logger.log(

    buildPrompt(

      getLatestNews()

    )

  );

}

function testCampaignGeneration() {

  const campaign = callAI(

    buildPrompt(

      getLatestNews()

    )

  );

  Logger.log(campaign);

}