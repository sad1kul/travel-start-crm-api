import { randomBytes } from "crypto";
import { env } from "../../config/env.js";
import { dataStore } from "../../shared/data/store.js";
import jwt from "jsonwebtoken";
export function signAccessToken(payload) {
    return jwt.sign(payload, env.JWT_SECRET, { expiresIn: "15m" });
}
export async function createRefreshToken(userId) {
    const token = randomBytes(40).toString("hex");
    await dataStore.saveRefreshToken({
        token,
        userId,
        expiresAt: Date.now() + env.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000
    });
    return token;
}
export async function rotateRefreshToken(oldToken, userId) {
    await dataStore.revokeRefreshToken(oldToken);
    return createRefreshToken(userId);
}
export async function revokeRefreshToken(token) {
    await dataStore.revokeRefreshToken(token);
}
export async function verifyRefreshToken(token) {
    if (!token) {
        return null;
    }
    return dataStore.getRefreshToken(token);
}
