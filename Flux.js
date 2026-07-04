/**
 * =========================================================
 * ReXell Marketing OS
 * FLUX Image Service
 * =========================================================
 */

const FLUX_MODEL =
  "black-forest-labs/FLUX.1-schnell";

function generateFluxImage(prompt) {

  const apiKey =
    PropertiesService
      .getScriptProperties()
      .getProperty("HF_API_KEY");

  if (!apiKey) {

    throw new Error(
      "HF_API_KEY not found in Script Properties."
    );

  }

  const url =
    "https://api-inference.huggingface.co/models/" +
    FLUX_MODEL;

  const payload = {

    inputs: prompt,

    options: {

      wait_for_model: true

    }

  };

  const options = {

    method: "post",

    contentType: "application/json",

    headers: {

      Authorization:
        "Bearer " + apiKey

    },

    payload:
      JSON.stringify(payload),

    muteHttpExceptions: true

  };

  const response =
    UrlFetchApp.fetch(url, options);

  const code =
    response.getResponseCode();

  if (code != 200) {

    Logger.log(
      response.getContentText()
    );

    throw new Error(
      "FLUX API Error (" +
      code +
      ")"
    );

  }

  return response.getBlob();

}

/**
 * =========================================================
 * Test FLUX
 * =========================================================
 */

function testFlux() {

  const blob = generateFluxImage(

`A premium futuristic marketing illustration of secure blockchain ticketing.
Blue and white color palette.
Corporate style.
Minimal.
No text.
3D lighting.`

  );

  Logger.log(blob.getContentType());

  Logger.log(blob.getBytes().length);

}