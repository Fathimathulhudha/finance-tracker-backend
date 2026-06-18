import express from "express";

import {
  addTransaction,
  getTransactions,
  getSummary,
  getChartData,
  getInsight,
} from "../controllers/transactionController.js";

const router = express.Router();

router.post("/", addTransaction);

router.get("/", getTransactions);

router.get("/summary", getSummary);

router.get("/chart", getChartData);

router.get("/insight", getInsight);

export default router;