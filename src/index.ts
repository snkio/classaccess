import express, { type Express } from "express";
import cookieParser from "cookie-parser";
import { userRouter } from "./routes/user.router";
import { authRouter } from "./routes/auth.router";
const PORT = 3000;

const app: Express = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api/users", userRouter);
app.use("/api/auth", authRouter);

app.listen(PORT, () => {
  console.log(`Server launched on: http://localhost:${PORT}`);
});
