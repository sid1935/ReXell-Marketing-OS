function fetchNews() {

  const rss =
  "https://news.google.com/rss/search?q=(concert+tickets+OR+festival+tickets+OR+sports+tickets)+AND+(fraud+OR+resale+OR+ticket)&hl=en-IN&gl=IN&ceid=IN:en";

  const xml = UrlFetchApp.fetch(rss).getContentText();

  const document = XmlService.parse(xml);

  const channel =
    document.getRootElement()
    .getChild("channel");

  const items =
    channel.getChildren("item");

  return items;

}