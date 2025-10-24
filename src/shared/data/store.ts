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
  }
};
