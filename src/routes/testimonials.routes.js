import express from "express";
import {
  createTestimonial,
  deleteTestimonial,
  getAllTestimonials,
  updateTestimonial,
} from "../controllers/testimonials.controller.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";

const router = express.Router();

router.get("/all", getAllTestimonials);

router.post("/", adminMiddleware, createTestimonial);
router.put("/:id", adminMiddleware, updateTestimonial);
router.delete("/:id", adminMiddleware, deleteTestimonial);

export default router;
