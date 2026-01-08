import createApp from "./app";
import { testDbConnection } from "./db/db";

const app = createApp();
const HOST = process.env.HOST;
const PORT = process.env.PORT;

const startServer = async () => {
  try {
    await testDbConnection();
    app.listen(PORT, () => {
      console.log(`Server running on http://${HOST}:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
