import express from "express";
import cors from "cors";
import { configDotenv } from "dotenv";

configDotenv();
const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("<h1>Welcome to my first deployed app");
});

app.listen(5000, () => console.log(`Server running on port ${PORT}`));

export default app;
