import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "@config/env";
import { HttpError } from "@shared/middleware/error-handler";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    officeId: string;
    roles: string[];
  };
}

export function requireAuth(req: AuthenticatedRequest, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return next(new HttpError(401, "Missing authorization header"));
  }

  const [, token] = authHeader.split(" ");
  if (!token) {
    return next(new HttpError(401, "Invalid authorization header"));
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as {
      sub: string;
      officeId: string;
      roles: string[];
    };

    req.user = {
      id: payload.sub,
      officeId: payload.officeId,
      roles: payload.roles
    };

    return next();
  } catch (error) {
    return next(new HttpError(401, "Invalid or expired token"));
  }
}
