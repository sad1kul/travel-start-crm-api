import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler } from "./shared/middleware/error-handler.js";
import authRoutes from "./features/auth/auth.routes.js";
import dashboardRoutes from "./features/dashboard/dashboard.routes.js";
import { requireAuth } from "./features/auth/auth.middleware.js";
import settingsRoutes from "./features/settings/settings.routes.js";
const app = express();
app.use(helmet());
app.use(cors({
    origin: env.FRONTEND_ORIGIN,
    credentials: true
}));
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
