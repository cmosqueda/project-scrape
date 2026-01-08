import { Request, Response } from "express";

export const handleGetTest = async (req: Request, res: Response) => {
  try {
    res.status(200).json({ message: "Yo ga work imo test route bruh" });
  } catch (error) {
    console.error("Test route error: ", error);
    res.status(500).send("Internal Server Error");
  }
};

export const handlePostTest = async (req: Request, res: Response) => {
  const { data } = req.body;
  if (!data) return res.status(400).json({ error: "No data provided in body" });

  try {
    res.status(200).json({
      message: "POST request successful",
      received: data,
    });
  } catch (error) {
    console.error("Test POST error:", error);
    res.status(500).send("Internal Server Error");
  }
};

export const handlePutTest = async (req: Request, res: Response) => {
  const { info } = req.body;
  if (!info) return res.status(400).json({ error: "No info provided in body" });
  try {
    res.status(200).json({
      message: "PUT request successful",
      received: info,
    });
  } catch (error) {
    console.error("Test PUT error:", error);
    res.status(500).send("Internal Server Error");
  }
};

export const handlePatchTest = async (req: Request, res: Response) => {
  const { update } = req.body;
  if (!update) return res.status(400).json({ error: "No update provided in body" });
  try {
    res.status(200).json({
      message: "PATCH request successful",
      received: update,
    });
  } catch (error) {
    console.error("Test PATCH error:", error);
    res.status(500).send("Internal Server Error");
  }
};

export const handleDeleteTest = async (req: Request, res: Response) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ error: "No id provided in body" });
  try {
    res.status(200).json({
      message: "DELETE request successful",
      deletedId: id,
    });
  } catch (error) {
    console.error("Test DELETE error:", error);
    res.status(500).send("Internal Server Error");
  }
};
