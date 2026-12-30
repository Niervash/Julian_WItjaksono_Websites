import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = fileURLToPath(new URL(".", import.meta.url));
const DIST_DIR = resolve(ROOT_DIR, "dist");
const PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".eot": "application/vnd.ms-fontobject",
  ".pdf": "application/pdf",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx":
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".doc": "application/msword",
  ".docx":
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".wasm": "application/wasm",
};

function sendText(res, statusCode, message, extraHeaders = {}) {
  const body = Buffer.from(message, "utf8");
  res.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Length": body.length,
    ...extraHeaders,
  });
  res.end(body);
}

function resolveSafePath(urlPathname) {
  if (urlPathname.includes("\0")) return null;
  const relativePath = urlPathname.replace(/^\/+/, "");
  const filePath = resolve(DIST_DIR, relativePath);
  if (filePath !== DIST_DIR && !filePath.startsWith(`${DIST_DIR}${sep}`)) {
    return null;
  }
  return filePath;
}

const server = createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    sendText(res, 405, "Method Not Allowed", { Allow: "GET, HEAD" });
    return;
  }

  if (!existsSync(DIST_DIR)) {
    sendText(
      res,
      500,
      'Build folder "dist" not found. Run "npm run build" first.',
    );
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(
      new URL(req.url ?? "/", "http://localhost").pathname,
    );
  } catch {
    sendText(res, 400, "Bad Request");
    return;
  }

  const safePath = resolveSafePath(pathname);
  if (!safePath) {
    sendText(res, 403, "Forbidden");
    return;
  }

  let filePath = safePath;
  let fileStat = existsSync(filePath) ? statSync(filePath) : null;

  if (fileStat?.isDirectory()) {
    const indexPath = resolve(filePath, "index.html");
    if (existsSync(indexPath)) {
      filePath = indexPath;
      fileStat = statSync(indexPath);
    } else {
      fileStat = null;
    }
  }

  if (!fileStat || !fileStat.isFile()) {
    // File dengan ekstensi yang tidak ditemukan -> 404 (mis. gambar / PPT hilang).
    // Route SPA tanpa ekstensi -> fallback ke index.html.
    if (extname(pathname) !== "") {
      sendText(res, 404, "Not Found");
      return;
    }

    filePath = resolve(DIST_DIR, "index.html");
    if (!existsSync(filePath)) {
      sendText(
        res,
        500,
        'Build file "dist/index.html" not found. Run "npm run build" first.',
      );
      return;
    }
    fileStat = statSync(filePath);
  }

  const extension = extname(filePath).toLowerCase();
  const isHashedAsset = pathname.startsWith("/assets/");
  const headers = {
    "Content-Type": MIME_TYPES[extension] ?? "application/octet-stream",
    "Content-Length": fileStat.size,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control":
      extension === ".html"
        ? "no-cache"
        : isHashedAsset
          ? "public, max-age=31536000, immutable"
          : "public, max-age=3600",
  };

  res.writeHead(200, headers);

  if (req.method === "HEAD") {
    res.end();
    return;
  }

  const stream = createReadStream(filePath);
  stream.on("error", () => {
    if (!res.headersSent) {
      sendText(res, 500, "Internal Server Error");
    } else {
      res.destroy();
    }
  });
  stream.pipe(res);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Portfolio server listening on port ${PORT}`);
});
