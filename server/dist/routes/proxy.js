"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const node_fetch_1 = __importDefault(require("node-fetch"));
const injectScript_1 = require("../utils/injectScript");
const router = express_1.default.Router();
router.get("/", async (req, res) => {
    const targetUrl = req.query.url;
    if (!targetUrl) {
        return res.status(400).send("No URL provided");
    }
    try {
        const response = await (0, node_fetch_1.default)(targetUrl);
        const html = await response.text();
        const modifiedHtml = (0, injectScript_1.injectSelectorScript)(html);
        res.send(modifiedHtml);
    }
    catch (error) {
        console.error("Proxy error: ", error);
        res.status(500).send("Failed to fetch target URL");
    }
});
exports.default = router;
