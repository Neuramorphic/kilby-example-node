// A small web service for trying deploys on Kilby: it answers on the port Kilby gives it (PORT).
const http = require("node:http");

const port = Number(process.env.PORT || 8080);
const greeting = process.env.GREETING || "Hello from Kilby";
const started = new Date().toISOString();

const server = http.createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("ok\n");
    return;
  }
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ app: "kilby-example-node", message: greeting, started }) + "\n");
});

server.listen(port, () => console.log(`kilby-example-node listening on port ${port}`));
