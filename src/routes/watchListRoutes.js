import express from "express";
import {
  addToWatchList,
  getWatchList,
  updateWatchList,
  deleteWatchList,
} from "../controllers/watchListController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getWatchList);
router.post("/", addToWatchList);
router.put("/:id", updateWatchList);
router.delete("/:id", deleteWatchList);

export default router;
