"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const proxy_1 = __importDefault(require("./routes/proxy"));
const test_1 = __importDefault(require("./routes/test"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// register routes
app.use("/proxy", proxy_1.default);
app.use("/test", test_1.default);
exports.default = app;
