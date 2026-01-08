"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
router.get("/", async (req, res) => {
    try {
        res.status(200).json({ message: "Yo ga work imo test route bruhhhhihi" });
    }
    catch (error) {
        console.error("Test route error: ", error);
        res.status(500).send("Internal Server Error");
    }
});
router.post("/test-post", async (req, res) => {
    const { data } = req.body;
    if (!data)
        return res.status(400).json({ error: "No data provided in body" });
    try {
        res.status(200).json({
            message: "POST request successful",
            received: data,
        });
    }
    catch (error) {
        console.error("Test POST error:", error);
        res.status(500).send("Internal Server Error");
    }
});
router.put("/test-put", async (req, res) => {
    const { info } = req.body;
    if (!info)
        return res.status(400).json({ error: "No info provided in body" });
    try {
        res.status(200).json({
            message: "PUT request successful",
            received: info,
        });
    }
    catch (error) {
        console.error("Test PUT error:", error);
        res.status(500).send("Internal Server Error");
    }
});
router.patch("/test-patch", async (req, res) => {
    const { update } = req.body;
    if (!update)
        return res.status(400).json({ error: "No update provided in body" });
    try {
        res.status(200).json({
            message: "PATCH request successful",
            received: update,
        });
    }
    catch (error) {
        console.error("Test PATCH error:", error);
        res.status(500).send("Internal Server Error");
    }
});
router.delete("/test-delete", async (req, res) => {
    const { id } = req.body;
    if (!id)
        return res.status(400).json({ error: "No id provided in body" });
    try {
        res.status(200).json({
            message: "DELETE request successful",
            deletedId: id,
        });
    }
    catch (error) {
        console.error("Test DELETE error:", error);
        res.status(500).send("Internal Server Error");
    }
});
exports.default = router;
