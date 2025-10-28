import { config } from "dotenv";
import { z } from "zod";
config();
const envSchema = z.object({
    PORT: z.coerce.number().default(4000),
    DATABASE_URL: z.string().min(1),
    JWT_SECRET: z.string().min(24),
    REFRESH_TOKEN_SECRET: z.string().min(24),
    REFRESH_TOKEN_TTL_DAYS: z.coerce.number().positive().default(7),
    FRONTEND_ORIGIN: z.string().url().default("http://localhost:4200")
});
const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
    console.error("Invalid environment variables", parsed.error.flatten().fieldErrors);
    throw new Error("Invalid environment variables");
}
export const env = parsed.data;
