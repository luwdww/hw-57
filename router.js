import { parse } from "url";
import {
  handleHome,
  handleAbout,
  handleContact,
  handleSubmit,
  handleNotFound,
  handleServerError
} from "./handlers.js";

export function handleRequest(req, res) {
  try {
    const parsedUrl = parse(req.url, true);
    const { pathname } = parsedUrl;
    const method = req.method;

    if (method === "GET") {
      if (pathname === "/") return handleHome(res);
      if (pathname === "/about") return handleAbout(res);
      if (pathname === "/contact") return handleContact(res);
      return handleNotFound(res);
    }

    if (method === "POST") {
      if (pathname === "/submit") return handleSubmit(req, res);
      return handleNotFound(res);
    }

    return handleNotFound(res);
  } catch (err) {
    console.error(err);
    handleServerError(res);
  }
}