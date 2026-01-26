import { Router } from "express";
import { z } from "zod";
import { dataStore } from "../../shared/data/store.js";
const router = Router();
const addressSchema = z.object({
    line1: z.string().min(1),
    line2: z.string().optional().default(""),
    city: z.string().min(1),
    country: z.string().min(1)
});
const posSchema = z.object({
    country: z.string().min(1),
    city: z.string().min(1),
    market: z.string().min(1)
});
const companyProfileSchema = z.object({
    legalName: z.string().min(1),
    tradingName: z.string().min(1),
    contactEmail: z.string().email(),
    contactPhone: z.string().min(5),
    address: addressSchema,
    pos: posSchema
});
const partnerSchema = z.object({
    name: z.string().min(1),
    type: z.enum(["airline", "agency"]),
    market: z.string().min(1),
    status: z.enum(["active", "planned", "inactive"])
});
const agentSchema = z.object({
    fullName: z.string().min(1),
    email: z.string().email(),
    officeId: z.string().min(1),
    agentId: z.string().min(1),
    role: z.enum(["agent", "supervisor", "admin"]),
    status: z.enum(["active", "inactive"])
});
const capabilitySchema = z.object({
    id: z.string().min(1),
    key: z.string().min(1),
    name: z.string().min(1),
    category: z.string().min(1),
    description: z.string().min(1),
    status: z.enum(["available", "planned", "not_supported"])
});
router.get("/settings/company", (_req, res) => {
    res.json(dataStore.getCompanyProfile());
});
router.put("/settings/company", (req, res, next) => {
    try {
        const payload = companyProfileSchema.parse(req.body);
        const updated = dataStore.updateCompanyProfile(payload);
        return res.json(updated);
    }
    catch (error) {
        return next(error);
    }
});
router.get("/settings/partners", (_req, res) => {
    res.json({ items: dataStore.getPartners() });
});
router.post("/settings/partners", (req, res, next) => {
    try {
        const payload = partnerSchema.parse(req.body);
        const created = dataStore.addPartner(payload);
        return res.status(201).json(created);
    }
    catch (error) {
        return next(error);
    }
});
router.delete("/settings/partners/:id", (req, res, next) => {
    try {
        const removed = dataStore.removePartner(req.params.id);
        if (!removed) {
            return res.status(404).json({ message: "Partner not found" });
        }
        return res.status(204).send();
    }
    catch (error) {
        return next(error);
    }
});
router.get("/settings/agents", (_req, res) => {
    const items = dataStore.getAgents();
    res.json({ items, total: items.length });
});
router.post("/settings/agents", (req, res, next) => {
    try {
        const payload = agentSchema.parse(req.body);
        const created = dataStore.addAgent(payload);
        return res.status(201).json(created);
    }
    catch (error) {
        return next(error);
    }
});
router.delete("/settings/agents/:id", (req, res, next) => {
    try {
        const removed = dataStore.removeAgent(req.params.id);
        if (!removed) {
            return res.status(404).json({ message: "Agent not found" });
        }
        return res.status(204).send();
    }
    catch (error) {
        return next(error);
    }
});
router.get("/settings/capabilities", (_req, res) => {
    res.json({ items: dataStore.getCapabilities() });
});
router.put("/settings/capabilities", (req, res, next) => {
    try {
        const payload = z.array(capabilitySchema).parse(req.body);
        const updated = dataStore.updateCapabilities(payload);
        return res.json({ items: updated });
    }
    catch (error) {
        return next(error);
    }
});
export default router;
