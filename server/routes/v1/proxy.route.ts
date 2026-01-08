import express, { Request, Response } from "express";
import fetch from "node-fetch";
import { injectSelectorScript } from "../../utils/injectScript";

const proxyRoutes = express.Router();

proxyRoutes.get("/", async (req: Request, res: Response) => {
  const targetUrl = req.query.url as string;

  if (!targetUrl) {
    return res.status(400).send("No URL provided");
  }

  try {
    const response = await fetch(targetUrl);
    const html = await response.text();

    const modifiedHtml = injectSelectorScript(html);
    res.send(modifiedHtml);
  } catch (error) {
    console.error("Proxy error: ", error);
    res.status(500).send("Failed to fetch target URL");
  }
});

export default proxyRoutes;
