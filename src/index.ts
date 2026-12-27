import express, { type Express } from "express";
import cookieParser from "cookie-parser";
import { userRouter } from "./routes/user.router";
import { authRouter } from "./routes/auth.router";
import { roomRouter } from "./routes/room.router";
import { errorHandler } from "./middlewares/error.middleware";
import { bookingRouter } from "./routes/booking.router";
const PORT = 3000;

const app: Express = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api/users", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/rooms", roomRouter);
app.use("/api/bookings", bookingRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server launched on: http://localhost:${PORT}`);
});
