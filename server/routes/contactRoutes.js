import express from "express";
import {
  addContactMessage,
  getContactMessages,
  deleteContactMessage,
} from "../controllers/contactController.js";

const router = express.Router();

router.post("/", addContactMessage); // POST /api/contact
router.get("/", getContactMessages); // GET  /api/contact
router.delete("/:id", deleteContactMessage); // ✅ DELETE

export default router;
