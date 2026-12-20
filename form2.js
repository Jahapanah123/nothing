const http = require("http");
const fs = require("fs");

http.createServer((req, res) => {
  if (req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const msg = new URLSearchParams(body).get("username");
      fs.readFile("users.txt", "utf8", (err, old) => {
        fs.writeFile("users.txt", msg + "<br>" + (old || ""), () => {
          res.writeHead(302, { Location: "/" });
          res.end();
        });
      });
    });
  } else {
    fs.readFile("users.txt", "utf8", (err, data) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end((data || "") + '<form method="POST"><input name="username"><button>Save</button></form>');
    });
  }
}).listen(3001);