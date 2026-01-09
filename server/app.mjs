import "dotenv/config";
import http from "http";
import app from "./server.mjs";
import { connectDB } from "./db/database.mjs";
import { initSocket } from "./socket/index.js";

const port = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    const server = http.createServer(app);

    initSocket(server);

    server.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

startServer();
