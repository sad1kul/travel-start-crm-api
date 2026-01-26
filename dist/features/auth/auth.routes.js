import { Router } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { env } from "../../config/env.js";
import { dataStore } from "../../shared/data/store.js";
import { signAccessToken, createRefreshToken, verifyRefreshToken, rotateRefreshToken, revokeRefreshToken } from "./token-service.js";
import { HttpError } from "../../shared/middleware/error-handler.js";
const loginSchema = z.object({
    officeId: z.string().min(1),
    agentId: z.string().min(1),
    password: z.string().min(8)
});
const router = Router();
function toUserDto(user) {
    if (!user)
        return null;
    return {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        roles: user.roles
    };
}
router.post("/login", async (req, res, next) => {
    try {
        const payload = loginSchema.parse(req.body);
        const user = await dataStore.findUserByCredentials(payload.officeId, payload.agentId);
        if (!user || !(await bcrypt.compare(payload.password, user.passwordHash))) {
            throw new HttpError(401, "Those credentials do not match our records.");
        }
        const roles = user.roles;
        const accessToken = signAccessToken({
            sub: user.id,
            officeId: user.officeId,
            roles
        });
        const refreshToken = await createRefreshToken(user.id);
        const isProd = process.env.NODE_ENV === "production";
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? "none" : "lax",
            maxAge: env.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000
        });
        return res.json({
            accessToken,
            user: toUserDto(user)
        });
    }
    catch (error) {
        return next(error);
    }
});
router.post("/refresh", async (req, res, next) => {
    try {
        const token = req.cookies?.refreshToken;
        const record = await verifyRefreshToken(token);
        if (!record) {
            throw new HttpError(401, "Refresh token invalid or expired");
        }
        const user = await dataStore.findUserById(record.userId);
        if (!user) {
            throw new HttpError(401, "User not found");
        }
        const roles = user.roles;
        const accessToken = signAccessToken({
            sub: user.id,
            officeId: user.officeId,
            roles
        });
        const newRefreshToken = await rotateRefreshToken(record.token, user.id);
        const isProd = process.env.NODE_ENV === "production";
        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? "none" : "lax",
            maxAge: env.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000
        });
        return res.json({
            accessToken,
            user: toUserDto(user)
        });
    }
    catch (error) {
        return next(error);
    }
});
router.post("/logout", async (req, res, next) => {
    try {
        const token = req.cookies?.refreshToken;
        if (token) {
            await revokeRefreshToken(token);
        }
        res.clearCookie("refreshToken");
        res.status(204).send();
    }
    catch (error) {
        return next(error);
    }
});
export default router;
