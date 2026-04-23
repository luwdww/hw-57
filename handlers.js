import querystring from "querystring";
import { createHTML, sendResponse, sanitize } from "./utils.js";

const MAX_BODY_SIZE = 1e6; // 1MB

// GET
export function handleHome(res) {
  sendResponse(res, 200, createHTML("Home", "Welcome to the Home Page"));
}

export function handleAbout(res) {
  sendResponse(res, 200, createHTML("About", "Learn more about us"));
}

export function handleContact(res) {
  sendResponse(res, 200, createHTML("Contact", "Get in touch"));
}

// POST
export function handleSubmit(req, res) {
  let body = "";

  req.on("data", chunk => {
    body += chunk;

    if (body.length > MAX_BODY_SIZE) {
      sendResponse(res, 413, createHTML("Error", "Payload Too Large"));
      req.connection.destroy();
    }
  });

  req.on("end", () => {
    try {
      const parsed = querystring.parse(body);

      let name = sanitize(parsed.name || "");
      let email = sanitize(parsed.email || "");

      if (!name || !email) {
        return sendResponse(res, 400, createHTML("Error", "Invalid form data"));
      }

      const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Form Submitted</title>
</head>
<body>
<h1>Form Submitted</h1>
<p>Name: ${name}</p>
<p>Email: ${email}</p>
</body>
</html>`;

      sendResponse(res, 200, html);
    } catch (err) {
      console.error(err);
      sendResponse(res, 500, createHTML("Error", "Server Error"));
    }
  });
}

// Errors
export function handleNotFound(res) {
  sendResponse(res, 404, createHTML("404", "Page Not Found"));
}

export function handleServerError(res) {
  sendResponse(res, 500, createHTML("500", "Server Error"));
}