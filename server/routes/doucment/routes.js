import express from "express";
import Documents from "../../models/Documents.js";
import { verifyToken } from "../../middleware/auth.js";
const router = express.Router();

router.post("/", verifyToken, async (req, res) => {
  try {
    const data = { ...req.body, owner: req.user.id };
    const document = await Documents.create(data);
    return res
      .status(201)
      .json({ document, Message: "Document has been created" });
  } catch (error) {
    return res.status(400).json({
      Message: "Document could not been created",
      error: error.Message,
    });
  }
});

router.get("/", verifyToken, async (req, res) => {
  try {
    const documents = await Documents.find({ owner: req.user.id });
    return res.status(200).json(documents);
  } catch (error) {
    return res.status(400).json({ error: error.Message });
  }
});

router.patch("/update/:id", verifyToken, async (req, res) => {
  try {
    const document = await Documents.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!document)
      return res.status(404).json({ Message: "Document does not exist" });
    return res
      .status(201)
      .json({ document, Message: "Document has been updated" });
  } catch (error) {
    return res.status(400).json({ error: error.Message });
  }
});

router.get("/user/:id", verifyToken, async (req, res) => {
  try {
    const userId = req.params.id;
    const documents = await Documents.find({
      $or: [{ owner: userId }, { sharedWith: userId }],
    }).populate("owner", "name email");

    return res.status(200).json({ documents });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

router.get("/:id", verifyToken, async (req, res) => {
  try {
    const document = await Documents.findById(req.params.id);
    return res.status(200).json({ document });
  } catch (error) {
    return res.status(400).json({ error: error.Message });
  }
});

router.delete("/delete/:id", verifyToken, async (req, res) => {
  try {
    const document = await Documents.findByIdAndDelete(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!document)
      return res.status(404).json({ Message: "Document does not exist" });
    return res
      .status(201)
      .json({ document, Message: "Document has been updated" });
  } catch (error) {
    return res.status(400).json({ error: error.Message });
  }
});

export default router;
