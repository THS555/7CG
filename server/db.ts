import { eq, and, gte, lte, desc, sum, count } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, participants, advances, investmentForms, formSignatures, profitDistributions, profitDistributionDetails, quotaHistory, financialMovements, notifications, fundSettings } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Participants queries
export async function getAllParticipants() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(participants).orderBy(participants.name);
}

export async function getParticipantById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(participants).where(eq(participants.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createParticipant(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(participants).values({
    name: data.name,
    email: data.email,
    phone: data.phone,
    cpf: data.cpf,
    totalQuotas: data.totalQuotas || 0,
    entryDate: new Date(data.entryDate),
    status: "active",
  });
  
  return result;
}

export async function updateParticipant(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.update(participants).set({
    name: data.name,
    email: data.email,
    phone: data.phone,
    cpf: data.cpf,
    totalQuotas: data.totalQuotas,
    exitDate: data.exitDate ? new Date(data.exitDate) : undefined,
    status: data.status,
    updatedAt: new Date(),
  }).where(eq(participants.id, id));
}

// Advances queries
export async function getAllAdvances() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(advances).orderBy(desc(advances.createdAt));
}

export async function getAdvanceById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(advances).where(eq(advances.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createAdvance(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const taxRate = data.propertyType === "land" ? 5 : 15;
  const advanceValue = Number(data.commissionValue) * (1 - taxRate / 100);
  
  const result = await db.insert(advances).values({
    brokerName: data.brokerName,
    brokerEmail: data.brokerEmail,
    brokerPhone: data.brokerPhone,
    commissionValue: data.commissionValue,
    propertyType: data.propertyType,
    taxRate: taxRate.toString(),
    advanceValue: advanceValue.toString(),
    advanceDate: new Date(data.advanceDate),
    expectedReceiptDate: new Date(data.expectedReceiptDate),
    status: "open",
    contractUrl: data.contractUrl,
    notes: data.notes,
  });
  
  return result;
}

export async function updateAdvanceStatus(id: number, status: string, paymentDate?: Date) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const updateData: any = {
    status,
    updatedAt: new Date(),
  };
  
  if (paymentDate) {
    updateData.paymentDate = paymentDate;
  }
  
  return db.update(advances).set(updateData).where(eq(advances.id, id));
}

// Investment Forms queries
export async function getAllForms() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(investmentForms).orderBy(desc(investmentForms.createdAt));
}

export async function getFormById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(investmentForms).where(eq(investmentForms.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createForm(data: any, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(investmentForms).values({
    formType: data.formType,
    title: data.title,
    description: data.description,
    totalValue: data.totalValue,
    status: "draft",
    createdBy: userId,
  });
  
  return result;
}

export async function getFormSignatures(formId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(formSignatures).where(eq(formSignatures.formId, formId));
}

export async function signForm(formId: number, participantId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.update(formSignatures)
    .set({
      signed: true,
      signedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(and(
      eq(formSignatures.formId, formId),
      eq(formSignatures.participantId, participantId)
    ));
}

// Profit Distribution queries
export async function getProfitDistributionByYear(year: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(profitDistributions).where(eq(profitDistributions.year, year)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createProfitDistribution(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const profitPerQuota = Number(data.totalProfit) / data.totalQuotas;
  
  const result = await db.insert(profitDistributions).values({
    year: data.year,
    totalProfit: data.totalProfit,
    totalQuotas: data.totalQuotas,
    profitPerQuota: profitPerQuota.toString(),
    distributionDate: new Date(data.distributionDate),
    status: "pending",
  });
  
  return result;
}

// Quota History queries
export async function addQuotaHistory(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(quotaHistory).values({
    participantId: data.participantId,
    action: data.action,
    quantity: data.quantity,
    value: data.value,
    description: data.description,
  });
}

// Financial Movements queries
export async function getAllFinancialMovements() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(financialMovements).orderBy(desc(financialMovements.movementDate));
}

export async function addFinancialMovement(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(financialMovements).values({
    type: data.type,
    category: data.category,
    description: data.description,
    value: data.value,
    relatedAdvanceId: data.relatedAdvanceId,
    relatedFormId: data.relatedFormId,
    movementDate: new Date(data.movementDate),
  });
}

// Notifications queries
export async function getUserNotifications(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt));
}

export async function createNotification(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(notifications).values({
    userId: data.userId,
    type: data.type,
    title: data.title,
    message: data.message,
    relatedEntityId: data.relatedEntityId,
  });
}

// Fund Settings queries
export async function getFundSettings() {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(fundSettings).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function initializeFundSettings() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const existing = await getFundSettings();
  if (existing) return existing;
  
  return db.insert(fundSettings).values({
    quotaValue: "5000.00",
    landTaxRate: "5.00",
    constructionTaxRate: "15.00",
    fundName: "Fundo de Investimento 7 CG",
  });
}

// Dashboard statistics
export async function getDashboardStats() {
  const db = await getDb();
  if (!db) return null;
  
  const totalParticipants = await db.select({ count: count() }).from(participants);
  const totalAdvances = await db.select({ sum: sum(advances.advanceValue) }).from(advances);
  const totalMovements = await db.select({ sum: sum(financialMovements.value) }).from(financialMovements);
  
  return {
    totalParticipants: totalParticipants[0]?.count || 0,
    totalAdvancesValue: totalAdvances[0]?.sum || 0,
    totalMovementsValue: totalMovements[0]?.sum || 0,
  };
}


// Users management queries
export async function getAllUsers() {
  const db = await getDb();
  if (!db) return [];
  return db.select({
    id: users.id,
    name: users.name,
    email: users.email,
    role: users.role,
    createdAt: users.createdAt,
  }).from(users).orderBy(users.name);
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select({
    id: users.id,
    name: users.name,
    email: users.email,
    role: users.role,
    createdAt: users.createdAt,
  }).from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createUser(data: {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const bcrypt = require('bcryptjs');
  const passwordHash = await bcrypt.hash(data.password, 10);
  const openId = `local_${data.email}_${Date.now()}`;
  
  const result = await db.insert(users).values({
    openId: openId,
    name: data.name,
    email: data.email,
    passwordHash: passwordHash,
    loginMethod: 'local',
    role: data.role,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  });
  
  return result;
}

export async function updateUser(id: number, data: {
  name?: string;
  email?: string;
  password?: string;
  role?: 'admin' | 'user';
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const updateData: Record<string, any> = {
    updatedAt: new Date(),
  };
  
  if (data.name) updateData.name = data.name;
  if (data.email) updateData.email = data.email;
  if (data.role) updateData.role = data.role;
  // Password update would go here with hashing
  
  const result = await db.update(users).set(updateData).where(eq(users.id, id));
  return result;
}

export async function deleteUser(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.delete(users).where(eq(users.id, id));
  return result;
}


// Notifications management
export async function deleteNotification(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.delete(notifications).where(eq(notifications.id, id));
  return result;
}

export async function markNotificationAsRead(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.update(notifications).set({
    read: true,
    readAt: new Date(),
  }).where(eq(notifications.id, id));
  return result;
}


// Password management
export async function updateUserPassword(userId: number, newPassword: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // In production, hash the password with bcrypt
  // For now, just store it (NOT RECOMMENDED FOR PRODUCTION)
  const result = await db.update(users).set({
    passwordHash: newPassword,
    mustChangePassword: false,
    lastPasswordChangedAt: new Date(),
  }).where(eq(users.id, userId));
  
  return result;
}
