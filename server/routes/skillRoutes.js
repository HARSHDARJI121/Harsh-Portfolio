import express from "express";
import {
  getSkills,
  addSkill,
  updateSkill,
  deleteSkill
} from "../controllers/skillController.js";
import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getSkills);
router.post("/", verifyAdmin, addSkill);
router.put("/:id", verifyAdmin, updateSkill);
router.delete("/:id", verifyAdmin, deleteSkill);

export default router;
