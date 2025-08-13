const fetch = require("node-fetch");

exports.handler = async function(event, context) {
  const url = event.queryStringParameters.url;
  if (!url) {
    return { statusCode: 400, body: "Missing URL" };
  }
  try {
    const r = await fetch(url);
    const html = await r.text();
    return { statusCode: 200, body: html };
  } catch (err) {
    return { statusCode: 500, body: err.toString() };
  }
};
