import express from "express";
import {
  getCertificates,
  addCertificate,
  updateCertificate,
  deleteCertificate
} from "../controllers/certificateController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC
router.get("/", getCertificates);

// ADMIN
router.post("/", verifyAdmin, addCertificate);
router.put("/:id", verifyAdmin, updateCertificate);
router.delete("/:id", verifyAdmin, deleteCertificate);

export default router;
