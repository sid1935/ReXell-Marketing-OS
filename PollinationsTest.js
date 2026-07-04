function testPollinationsDownload() {

  const url =
    "https://image.pollinations.ai/prompt/" +
    encodeURIComponent(
      "A modern blockchain ticketing illustration, blue corporate style"
    );

  const response = UrlFetchApp.fetch(url);

  Logger.log(response.getResponseCode());

  Logger.log(response.getBlob().getContentType());

  Logger.log(response.getBlob().getBytes().length);

}