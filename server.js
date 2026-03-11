import app from "./src/app.js";
import connectDB from "./src/config/db.config.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT | 8080;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server is running on port ${PORT}!`));
});
