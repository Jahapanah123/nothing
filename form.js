const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  // GET: form dikhao
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <form method="POST" action="/">
        <input name="username" placeholder="Enter name">
        <button>Save</button>
      </form>
    `);
  }
  // POST: form ka data file mein save karo
  else if (req.method === "POST" && req.url === "/") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const username = new URLSearchParams(body).get("username");
      fs.appendFile("users.txt", username + "\n", () => {
        res.writeHead(302, { Location: "/" }); // wapas form par bhej do
        res.end();
      });
    });
  }
  // baaki sab URLs
  else {
    res.writeHead(404);
    res.end("Page Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});