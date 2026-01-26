import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "@config/env";
import { errorHandler } from "@shared/middleware/error-handler";
import authRoutes from "@auth/auth.routes";
import dashboardRoutes from "@dashboard/dashboard.routes";
import { requireAuth } from "@auth/auth.middleware";
import settingsRoutes from "./features/settings/settings.routes";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.FRONTEND_ORIGIN,
    credentials: true
  })
);
app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRoutes);
app.use(requireAuth, dashboardRoutes);
app.use(requireAuth, settingsRoutes);

app.use(errorHandler);

if (process.env.NODE_ENV !== "test") {
  app.listen(env.PORT, () => {
    console.info(`🚀 API listening on http://localhost:${env.PORT}`);
  });
}

export default app;
