import { createServer } from "node:http";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import express from "express";
import { scramjetPath } from "@mercuryworkshop/scramjet/path";
import { controllerPath } from "@mercuryworkshop/scramjet-controller/path";
import { server as wisp } from "@mercuryworkshop/wisp-js/server";

const require = createRequire(import.meta.url);
const here = dirname(fileURLToPath(import.meta.url));

// these mount points are scramjet-controller's own defaults (config.scramjetPath,
// config.wasmPath, config.injectPath), so the client needs no path overrides
const libcurlPath = dirname(require.resolve("@mercuryworkshop/libcurl-transport"));

// this is a public tunnel, so keep it to the web. private and loopback
// addresses are already refused by default; without a port limit it would
// also relay ssh, mail and game traffic for anyone who found it.
wisp.options.port_whitelist = [80, 443];

const app = express();
app.use("/scramjet/", express.static(scramjetPath));
app.use("/controller/", express.static(controllerPath));
app.use("/libcurl/", express.static(libcurlPath));
app.use(express.static(join(here, "public")));

const server = createServer(app);

server.on("upgrade", (req, socket, head) => {
  if (req.url.startsWith("/wisp/")) {
    wisp.routeRequest(req, socket, head);
  } else {
    socket.destroy();
  }
});

const port = Number(process.env.PORT) || 10000;
server.listen(port, () => console.log(`kiwitool-proxy listening on ${port}`));
