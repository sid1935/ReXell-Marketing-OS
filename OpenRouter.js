/* ==========================================================
   ReXell Marketing OS
   OpenRouter Integration
   ========================================================== */

const OPENROUTER_MODEL = "deepseek/deepseek-chat-v3-0324";

/* ==========================================================
   Main AI Function
   ========================================================== */

function callAI(prompt) {

  const url =
    "https://openrouter.ai/api/v1/chat/completions";

const payload = {

    model: OPENROUTER_MODEL,

    max_tokens: 1800,

    temperature: 0.7,

    messages: [

        {

            role: "user",

            content: prompt

        }

    ]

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

    UrlFetchApp.fetch(

      url,

      options

    );

  const status =

    response.getResponseCode();

  const body =

    response.getContentText();

  Logger.log(body);

  if(status != 200){

    throw new Error(

      "OpenRouter Error (" +

      status +

      ")\n\n" +

      body

    );

  }

  const json =

    JSON.parse(body);

  if(

    !json.choices ||

    json.choices.length===0

  ){

    throw new Error(

      "No response returned from OpenRouter."

    );

  }

  let text =

    json.choices[0]

      .message

      .content;

        /* ==========================================================
     Clean Response
     ========================================================== */

  text = text.trim();

  text = text.replace(/```json/g, "");

  text = text.replace(/```/g, "");

  text = text.trim();

  Logger.log("========== OPENROUTER ==========");

  Logger.log(text);

  let result;

  try {

    result = JSON.parse(text);

  }

  catch(error){

    throw new Error(

      "AI returned invalid JSON.\n\n" +

      text

    );

  }

  /* ==========================================================
     Validation
     ========================================================== */

  if(!result.selectedArticle){

    throw new Error(

      "selectedArticle missing."

    );

  }

  if(!result.campaign){

    throw new Error(

      "campaign missing."

    );

  }

  if(!result.creative){

    throw new Error(

      "creative missing."

    );

  }
/* ==========================================================
     Return Original JSON
     ========================================================== */

return result;

}

/* ==========================================================
   Test OpenRouter
========================================================== */

function testOpenRouter() {

  const prompt = `
Return ONLY valid JSON.

{
  "selectedArticle":{
    "title":"Test Article",
    "reason":"Testing OpenRouter"
  },
  "campaign":{
    "name":"Test Campaign",
    "linkedin":"LinkedIn Post",
    "instagram":"Instagram Post",
    "twitter":"Twitter Post",
    "carousel":[
      "Slide 1",
      "Slide 2",
      "Slide 3",
      "Slide 4",
      "Slide 5"
    ]
  },
  "creative":{
    "imagePrompt":"Modern blockchain ticketing illustration",
    "hashtags":[
      "#ReXell",
      "#Blockchain",
      "#AI"
    ],
    "cta":"Learn More"
  }
}
`;

  const result = callAI(prompt);

  Logger.log("========== OPENROUTER RESULT ==========");

  Logger.log(

    JSON.stringify(

      result,

      null,

      2

    )

  );

}