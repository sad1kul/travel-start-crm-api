import { randomBytes } from "crypto";
import { env } from "@config/env";
import { dataStore } from "@shared/data/store";
import jwt from "jsonwebtoken";

interface JwtPayload {
  sub: string;
  officeId: string;
  roles: string[];
}

export function signAccessToken(payload: JwtPayload) {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: "15m" });
}

export async function createRefreshToken(userId: string) {
  const token = randomBytes(40).toString("hex");
  await dataStore.saveRefreshToken({
    token,
    userId,
    expiresAt: Date.now() + env.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000
  });
  return token;
}

export async function rotateRefreshToken(oldToken: string, userId: string) {
  await dataStore.revokeRefreshToken(oldToken);
  return createRefreshToken(userId);
}

export async function revokeRefreshToken(token: string) {
  await dataStore.revokeRefreshToken(token);
}

export async function verifyRefreshToken(token: string) {
  if (!token) {
    return null;
  }
  return dataStore.getRefreshToken(token);
}
