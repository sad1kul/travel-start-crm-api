import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import { HttpError } from "../../shared/middleware/error-handler.js";
export function requireAuth(req, _res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return next(new HttpError(401, "Missing authorization header"));
    }
    const [, token] = authHeader.split(" ");
    if (!token) {
        return next(new HttpError(401, "Invalid authorization header"));
    }
    try {
        const payload = jwt.verify(token, env.JWT_SECRET);
        req.user = {
            id: payload.sub,
            officeId: payload.officeId,
            roles: payload.roles
        };
        return next();
    }
    catch (error) {
        return next(new HttpError(401, "Invalid or expired token"));
    }
}
