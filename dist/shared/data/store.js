import bcrypt from "bcryptjs";
const now = Date.now();
const userPasswordHash = bcrypt.hashSync("test1234", 10);
const users = [
    {
        id: "1",
        officeId: "DXB123",
        agentId: "AG-4581",
        fullName: "Travel Start Agent",
        email: "agent@travelstart.com",
        roles: ["agent"],
        passwordHash: userPasswordHash
    }
];
const dashboardStats = {
    todayBookings: 24,
    pendingTicketing: 8,
    scheduleChanges: 5,
    agingTasks: 3,
    revenueToday: {
        amount: 12800,
        currency: "AED"
    }
};
const queues = [
    {
        id: "1",
        kind: "ticketing",
        refId: "PNR-4821",
        ageMinutes: 12,
        slaAt: new Date(now + 60 * 60 * 1000).toISOString()
    },
    {
        id: "2",
        kind: "schedule_change",
        refId: "PNR-3819",
        ageMinutes: 25,
        slaAt: new Date(now + 2 * 60 * 60 * 1000).toISOString()
    },
    {
        id: "3",
        kind: "customer",
        refId: "PNR-1742",
        ageMinutes: 38,
        slaAt: new Date(now + 90 * 60 * 1000).toISOString()
    },
    {
        id: "4",
        kind: "payment",
        refId: "PNR-2981",
        ageMinutes: 52,
        slaAt: new Date(now + 3 * 60 * 60 * 1000).toISOString()
    },
    {
        id: "5",
        kind: "other",
        refId: "PNR-5042",
        ageMinutes: 64,
        slaAt: new Date(now + 4 * 60 * 60 * 1000).toISOString()
    }
];
const pnrs = [
    {
        id: "1",
        locator: "TS8F1A",
        status: "BOOKED",
        customerName: "Aisha Khan",
        agent: users[0].fullName,
        updatedAt: new Date(now).toISOString()
    },
    {
        id: "2",
        locator: "TS4C9D",
        status: "TICKETED",
        customerName: "John Smith",
        agent: users[0].fullName,
        updatedAt: new Date(now - 45 * 60 * 1000).toISOString()
    },
    {
        id: "3",
        locator: "TS3N7P",
        status: "ON_HOLD",
        customerName: "Maria Garcia",
        agent: users[0].fullName,
        updatedAt: new Date(now - 90 * 60 * 1000).toISOString()
    }
];
const activities = [
    {
        id: "1",
        title: "Added note to PNR TS8F1A",
        author: users[0].fullName,
        entityType: "PNR",
        entityId: "TS8F1A",
        type: "note",
        createdAt: new Date(now - 15 * 60 * 1000).toISOString()
    },
    {
        id: "2",
        title: "Uploaded attachment on booking TS4C9D",
        author: users[0].fullName,
        entityType: "BOOKING",
        entityId: "TS4C9D",
        type: "attachment",
        createdAt: new Date(now - 35 * 60 * 1000).toISOString()
    },
    {
        id: "3",
        title: "Task assigned for schedule change",
        author: users[0].fullName,
        entityType: "TASK",
        entityId: "SCH-104",
        type: "task",
        createdAt: new Date(now - 65 * 60 * 1000).toISOString()
    }
];
const refreshTokens = new Map();
let companyProfile = {
    legalName: "Travel Start Holdings (Pty) Ltd",
    tradingName: "Travel Start",
    contactEmail: "ops@travelstart.com",
    contactPhone: "+27 11 123 4567",
    address: {
        line1: "1 Travel Start Way",
        line2: "Rosebank",
        city: "Johannesburg",
        country: "South Africa"
    },
    pos: {
        country: "TBD",
        city: "TBD",
        market: "TBD"
    }
};
const partners = [
    {
        id: "p-001",
        name: "Emirates",
        type: "airline",
        market: "UAE",
        status: "planned"
    },
    {
        id: "p-002",
        name: "Qatar Airways",
        type: "airline",
        market: "Qatar",
        status: "planned"
    },
    {
        id: "p-003",
        name: "Travel Start B2B Network",
        type: "agency",
        market: "Global",
        status: "active"
    }
];
function createPartnerId() {
    return `p-${Math.random().toString(36).slice(2, 10)}`;
}
const agents = [
    {
        id: "a-001",
        fullName: "Travel Start Agent",
        email: "agent@travelstart.com",
        officeId: "DXB123",
        agentId: "AG-4581",
        role: "agent",
        status: "active"
    },
    {
        id: "a-002",
        fullName: "NDC Supervisor",
        email: "supervisor@travelstart.com",
        officeId: "DXB123",
        agentId: "AG-6002",
        role: "supervisor",
        status: "active"
    }
];
function createAgentId() {
    return `a-${Math.random().toString(36).slice(2, 10)}`;
}
const capabilities = [
    {
        id: "cap-001",
        key: "offer_search",
        name: "Offer Search",
        category: "Shopping",
        description: "Search for available offers and itineraries.",
        status: "planned"
    },
    {
        id: "cap-002",
        key: "offer_price",
        name: "Offer Price",
        category: "Shopping",
        description: "Price and reprice offers before order creation.",
        status: "planned"
    },
    {
        id: "cap-003",
        key: "order_create",
        name: "Order Create",
        category: "Order",
        description: "Create orders from selected offers.",
        status: "planned"
    },
    {
        id: "cap-004",
        key: "order_retrieve",
        name: "Order Retrieve",
        category: "Order",
        description: "Retrieve existing orders and details.",
        status: "planned"
    },
    {
        id: "cap-005",
        key: "order_change",
        name: "Order Change",
        category: "Order",
        description: "Modify an existing order or itinerary.",
        status: "planned"
    },
    {
        id: "cap-006",
        key: "order_cancel",
        name: "Order Cancel/Refund",
        category: "Order",
        description: "Cancel or refund orders.",
        status: "planned"
    },
    {
        id: "cap-007",
        key: "payment",
        name: "Payment",
        category: "Payments",
        description: "Collect payment and settle orders.",
        status: "planned"
    },
    {
        id: "cap-008",
        key: "ticketing",
        name: "Ticketing",
        category: "Fulfillment",
        description: "Issue tickets for confirmed orders.",
        status: "planned"
    },
    {
        id: "cap-009",
        key: "seat_selection",
        name: "Seat Selection",
        category: "Servicing",
        description: "Select and update seats.",
        status: "not_supported"
    },
    {
        id: "cap-010",
        key: "ancillaries",
        name: "Ancillaries",
        category: "Servicing",
        description: "Add baggage and extra services.",
        status: "planned"
    }
];
export const dataStore = {
    async findUserByCredentials(officeId, agentId) {
        return users.find((u) => u.officeId === officeId && u.agentId === agentId) ?? null;
    },
    async findUserById(id) {
        return users.find((u) => u.id === id) ?? null;
    },
    async getDashboardStats() {
        return dashboardStats;
    },
    async getQueueItems(filter) {
        const filtered = filter.kind ? queues.filter((q) => q.kind === filter.kind) : queues;
        return filtered;
    },
    async getQueueTotal(filter) {
        return (await dataStore.getQueueItems(filter)).length;
    },
    async getRecentPnrs(limit) {
        return pnrs
            .slice()
            .sort((a, b) => (a.updatedAt > b.updatedAt ? -1 : 1))
            .slice(0, limit);
    },
    async getRecentActivity(limit) {
        return activities
            .slice()
            .sort((a, b) => (a.createdAt > b.createdAt ? -1 : 1))
            .slice(0, limit);
    },
    async saveRefreshToken(token) {
        refreshTokens.set(token.token, token);
    },
    async getRefreshToken(token) {
        const record = refreshTokens.get(token);
        if (!record) {
            return null;
        }
        if (record.expiresAt < Date.now()) {
            refreshTokens.delete(token);
            return null;
        }
        return record;
    },
    async revokeRefreshToken(token) {
        refreshTokens.delete(token);
    },
    getCompanyProfile() {
        return companyProfile;
    },
    updateCompanyProfile(profile) {
        companyProfile = { ...profile };
        return companyProfile;
    },
    getPartners() {
        return partners.slice();
    },
    addPartner(payload) {
        const record = { id: createPartnerId(), ...payload };
        partners.push(record);
        return record;
    },
    removePartner(id) {
        const index = partners.findIndex((partner) => partner.id === id);
        if (index === -1) {
            return null;
        }
        const [removed] = partners.splice(index, 1);
        return removed;
    },
    getAgents() {
        return agents.slice();
    },
    addAgent(payload) {
        const record = { id: createAgentId(), ...payload };
        agents.unshift(record);
        return record;
    },
    removeAgent(id) {
        const index = agents.findIndex((agent) => agent.id === id);
        if (index === -1) {
            return null;
        }
        const [removed] = agents.splice(index, 1);
        return removed;
    },
    getCapabilities() {
        return capabilities.slice();
    },
    updateCapabilities(items) {
        capabilities.splice(0, capabilities.length, ...items);
        return capabilities.slice();
    }
};
