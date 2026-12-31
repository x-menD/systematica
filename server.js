import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import chat from "./api/chat.js";

// الملفات المسموح تتعرض بس
const files = {
  "/": ["index.html", "text/html"],
  "/content.js": ["content.js", "text/javascript"],
};

createServer(async (req, res) => {
  const path = req.url.split("?")[0];

  if (path === "/api/chat") {
    res.status = (c) => ((res.statusCode = c), res);
    res.json = (j) => {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify(j));
    };
    const chunks = [];
    let size = 0;
    try {
      for await (const c of req) {
        size += c.length;
        if (size > 20_000) return res.status(413).json({ error: "too large" });
        chunks.push(c);
      }
      req.body = JSON.parse(Buffer.concat(chunks).toString() || "{}");
    } catch {
      return res.status(400).json({ error: "bad request" });
    }
    return chat(req, res);
  }

  const file = files[path];
  if (!file) return res.writeHead(404).end("Not found");
  res.writeHead(200, { "Content-Type": `${file[1]}; charset=utf-8` });
  res.end(await readFile(new URL(file[0], import.meta.url)));
}).listen(process.env.PORT || 3000, "0.0.0.0");
