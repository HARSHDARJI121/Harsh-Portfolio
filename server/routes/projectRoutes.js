import express from "express";
import {
  getProjects,
  addProject,
  updateProject,
  deleteProject
} from "../controllers/projectController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC
router.get("/", getProjects);

// ADMIN
router.post("/", verifyAdmin, addProject);
router.put("/:id", verifyAdmin, updateProject);
router.delete("/:id", verifyAdmin, deleteProject);

export default router;
