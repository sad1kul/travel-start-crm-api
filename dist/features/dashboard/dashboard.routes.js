import { Router } from "express";
import { z } from "zod";
import { dataStore } from "../../shared/data/store.js";
const router = Router();
router.get("/stats/dashboard", async (_req, res, next) => {
    try {
        const stats = await dataStore.getDashboardStats();
        return res.json(stats);
    }
    catch (error) {
        return next(error);
    }
});
const queuesQuerySchema = z.object({
    limit: z.coerce.number().int().positive().max(50).default(5),
    type: z.string().optional(),
    aging: z.enum(["recent", "oldest"]).optional()
});
router.get("/queues", async (req, res, next) => {
    try {
        const params = queuesQuerySchema.parse(req.query);
        const items = await dataStore.getQueueItems({ kind: params.type });
        const ordered = params.aging === "oldest"
            ? [...items].sort((a, b) => b.ageMinutes - a.ageMinutes)
            : [...items].sort((a, b) => a.ageMinutes - b.ageMinutes);
        const limited = ordered.slice(0, params.limit);
        return res.json({
            items: limited,
            total: items.length
        });
    }
    catch (error) {
        return next(error);
    }
});
const limitQuerySchema = z.object({
    limit: z.coerce.number().int().positive().max(20).default(5)
});
router.get("/pnr/recent", async (req, res, next) => {
    try {
        const { limit } = limitQuerySchema.parse(req.query);
        const pnrs = await dataStore.getRecentPnrs(limit);
        return res.json({ items: pnrs });
    }
    catch (error) {
        return next(error);
    }
});
router.get("/activity/recent", async (req, res, next) => {
    try {
        const { limit } = limitQuerySchema.parse(req.query);
        const activity = await dataStore.getRecentActivity(limit);
        return res.json({ items: activity });
    }
    catch (error) {
        return next(error);
    }
});
export default router;
