import express from "express";
import {
  createEvent,
  deleteEvent,
  getAllEvents,
  getEventById,
  updateEvent,
} from "../controllers/events.controller.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";

const router = express.Router();

router.get("/all", getAllEvents);
router.get("/:id", getEventById);

router.post("/", adminMiddleware, createEvent);
router.put("/:id", adminMiddleware, updateEvent);
router.delete("/:id", adminMiddleware, deleteEvent);

export default router;
