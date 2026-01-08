import express from "express";
import * as testController from "../../controllers/v1/test.controller";

const testRoutes = express.Router();

testRoutes.get("/", testController.handleGetTest);

testRoutes.post("/test-post", testController.handlePostTest);

testRoutes.put("/test-put", testController.handlePutTest);

testRoutes.patch("/test-patch", testController.handlePatchTest);

testRoutes.delete("/test-delete", testController.handleDeleteTest);

export default testRoutes;
