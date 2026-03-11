import express from "express";
import {
  createMember,
  deleteMember,
  getAllMembers,
  updateMember,
} from "../controllers/members.controller.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";

const router = express.Router();

router.get("/all", getAllMembers);

router.post("/", adminMiddleware, createMember);
router.put("/:id", adminMiddleware, updateMember);
router.delete("/:id", adminMiddleware, deleteMember);

export default router;
