import { db } from "./prisma/db.js";

import express, { type Express, type Request, type Response } from "express";
const app = express();

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server launched on: http://localhost:${PORT}`);
});
