import bcrypt from "bcryptjs";

export type Role = "agent" | "supervisor" | "admin";

export interface UserRecord {
  id: string;
  officeId: string;
  agentId: string;
  fullName: string;
  email: string;
  roles: Role[];
  passwordHash: string;
}

export interface DashboardStatRecord {
  todayBookings: number;
  pendingTicketing: number;
  scheduleChanges: number;
  agingTasks: number;
  revenueToday: {
    amount: number;
    currency: string;
  };
}

export interface QueueRecord {
  id: string;
  kind: "ticketing" | "schedule_change" | "customer" | "payment" | "other";
  refId: string;
  ageMinutes: number;
  slaAt: string;
}

export type PnrStatus = "BOOKED" | "TICKETED" | "CANCELLED" | "ON_HOLD" | "UNKNOWN";

export interface PnrRecord {
  id: string;
  locator: string;
  status: PnrStatus;
  customerName: string;
  agent: string;
  updatedAt: string;
}

export type ActivityType = "note" | "attachment" | "task" | "other";

export interface ActivityRecord {
  id: string;
  title: string;
  author: string;
  entityType: string;
  entityId: string;
  type: ActivityType;
  createdAt: string;
}

export interface CompanyProfile {
  legalName: string;
  tradingName: string;
  contactEmail: string;
  contactPhone: string;
  address: {
    line1: string;
    line2?: string;
    city: string;
    country: string;
  };
  pos: {
    country: string;
    city: string;
    market: string;
  };
}

export type PartnerType = "airline" | "agency";
export type PartnerStatus = "active" | "planned" | "inactive";

export interface PartnerRecord {
  id: string;
  name: string;
  type: PartnerType;
  market: string;
  status: PartnerStatus;
}

export type AgentRole = "agent" | "supervisor" | "admin";
export type AgentStatus = "active" | "inactive";

export interface AgentRecord {
  id: string;
  fullName: string;
  email: string;
  officeId: string;
  agentId: string;
  role: AgentRole;
  status: AgentStatus;
}

export type CapabilityStatus = "available" | "planned" | "not_supported";

export interface CapabilityRecord {
  id: string;
  key: string;
  name: string;
  category: string;
  description: string;
  status: CapabilityStatus;
}

export type NdcEnvironment = "sandbox" | "production";
export type NdcSchemaSource = "XSD";

export interface NdcEndpointConfig {
  endpoint: string;
  username: string;
  password: string;
  enabled: boolean;
}

export interface NdcConfig {
  environment: NdcEnvironment;
  version: string;
  schemaSource: NdcSchemaSource;
  adoRegistrationId: string;
  zendeskUrl: string;
  sandbox: NdcEndpointConfig;
  production: NdcEndpointConfig;
}

type RefreshTokenRecord = {
  token: string;
  userId: string;
  expiresAt: number;
};

const now = Date.now();
const userPasswordHash = bcrypt.hashSync("test1234", 10);

const users: UserRecord[] = [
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

const dashboardStats: DashboardStatRecord = {
  todayBookings: 24,
  pendingTicketing: 8,
  scheduleChanges: 5,
  agingTasks: 3,
  revenueToday: {
    amount: 12800,
    currency: "AED"
  }
};

const queues: QueueRecord[] = [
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

const pnrs: PnrRecord[] = [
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

const activities: ActivityRecord[] = [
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

const refreshTokens = new Map<string, RefreshTokenRecord>();

let companyProfile: CompanyProfile = {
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

const partners: PartnerRecord[] = [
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

const agents: AgentRecord[] = [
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

const capabilities: CapabilityRecord[] = [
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

let ndcConfig: NdcConfig = {
  environment: "sandbox",
  version: "17.2",
  schemaSource: "XSD",
  adoRegistrationId: "PENDING-ADO",
  zendeskUrl: "https://emirates.zendesk.com",
  sandbox: {
    endpoint: "https://sandbox-ndc.accelya.example/ndc",
    username: "sandbox_user",
    password: "sandbox_pass",
    enabled: false
  },
  production: {
    endpoint: "https://ndc.emirates.example/ndc",
    username: "prod_user",
    password: "prod_pass",
    enabled: false
  }
};

export const dataStore = {
  async findUserByCredentials(officeId: string, agentId: string) {
    return users.find((u) => u.officeId === officeId && u.agentId === agentId) ?? null;
  },
  async findUserById(id: string) {
    return users.find((u) => u.id === id) ?? null;
  },
  async getDashboardStats() {
    return dashboardStats;
  },
  async getQueueItems(filter: Partial<{ kind: string }>) {
    const filtered = filter.kind ? queues.filter((q) => q.kind === filter.kind) : queues;
    return filtered;
  },
  async getQueueTotal(filter: Partial<{ kind: string }>) {
    return (await dataStore.getQueueItems(filter)).length;
  },
  async getRecentPnrs(limit: number) {
    return pnrs
      .slice()
      .sort((a, b) => (a.updatedAt > b.updatedAt ? -1 : 1))
      .slice(0, limit);
  },
  async getRecentActivity(limit: number) {
    return activities
      .slice()
      .sort((a, b) => (a.createdAt > b.createdAt ? -1 : 1))
      .slice(0, limit);
  },
  async saveRefreshToken(token: RefreshTokenRecord) {
    refreshTokens.set(token.token, token);
  },
  async getRefreshToken(token: string) {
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
  async revokeRefreshToken(token: string) {
    refreshTokens.delete(token);
  },
  getCompanyProfile() {
    return companyProfile;
  },
  updateCompanyProfile(profile: CompanyProfile) {
    companyProfile = { ...profile };
    return companyProfile;
  },
  getPartners() {
    return partners.slice();
  },
  addPartner(payload: Omit<PartnerRecord, "id">) {
    const record: PartnerRecord = { id: createPartnerId(), ...payload };
    partners.push(record);
    return record;
  },
  removePartner(id: string) {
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
  addAgent(payload: Omit<AgentRecord, "id">) {
    const record: AgentRecord = { id: createAgentId(), ...payload };
    agents.unshift(record);
    return record;
  },
  removeAgent(id: string) {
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
  updateCapabilities(items: CapabilityRecord[]) {
    capabilities.splice(0, capabilities.length, ...items);
    return capabilities.slice();
  },
  getNdcConfig() {
    return ndcConfig;
  },
  updateNdcConfig(payload: NdcConfig) {
    ndcConfig = { ...payload };
    return ndcConfig;
  }
};
