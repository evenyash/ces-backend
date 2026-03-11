import express from "express";
import cors from "cors";
import eventRoutes from "./routes/events.routes.js";
import memberRoutes from "./routes/members.routes.js";
import testimonialRoutes from "./routes/testimonials.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

app.use(
  cors({
    origin: "*",
  }),
);
app.use(express.json());

app.use("/api/events", eventRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/testimonials", testimonialRoutes);

app.use(errorMiddleware);

export default app;
