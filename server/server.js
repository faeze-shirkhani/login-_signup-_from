import "dotenv/config";
import { db } from "./model/connection.js";
import userRouter from "./routes/user.routes.js";
import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;


app.use(express.json())
app.use(cors())
app.use("/users", userRouter)

try {
  await db.sync();
  console.log("Database sync successfully.");

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
} catch (error) {
  console.error("Unable to synchronize the database:", error);
}
