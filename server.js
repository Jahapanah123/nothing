const http = require("http");

const server = http.createServer((req, res) => {
  let message;

  switch (req.url) {
    case "/":
      message = "Hello World";
      break;
    case "/pizza":
      message = "This is your pizza";
      break;
    case "/home":
      message = "Welcome home";
      break;
    case "/about":
      message = "Welcome to About Us";
      break;
    case "/node":
      message = "Welcome to my Node Js project";
      break;
    default:
      message = "Page Not Found";
  }

  res.writeHead(message === "Page Not Found" ? 404 : 200, {
    "Content-Type": "text/html",
  });
  res.end(`<h1>${message}</h1>`);
});

server.listen(3001, () => {
  console.log("Server running at http://localhost:3000");
});