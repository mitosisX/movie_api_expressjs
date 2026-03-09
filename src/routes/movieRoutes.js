import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", (req, res) => res.json({ message: "Index" }));

router.get("/hello", (req, res) => {
  res.json("Hello from exported");
});

export default router;
