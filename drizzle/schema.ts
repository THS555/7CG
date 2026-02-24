import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean, longtext, date } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  passwordHash: text("passwordHash"),
  mustChangePassword: boolean("mustChangePassword").default(true).notNull(),
  lastPasswordChangedAt: timestamp("lastPasswordChangedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Participantes do fundo de investimento
 */
export const participants = mysqlTable("participants", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 20 }),
  cpf: varchar("cpf", { length: 14 }).unique(),
  totalQuotas: int("totalQuotas").default(0).notNull(),
  entryDate: date("entryDate").notNull(),
  exitDate: date("exitDate"),
  status: mysqlEnum("status", ["active", "inactive", "pending"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Participant = typeof participants.$inferSelect;
export type InsertParticipant = typeof participants.$inferInsert;

/**
 * Histórico de cotas por participante
 */
export const quotaHistory = mysqlTable("quotaHistory", {
  id: int("id").autoincrement().primaryKey(),
  participantId: int("participantId").notNull(),
  action: mysqlEnum("action", ["purchase", "transfer_out", "transfer_in", "distribution"]).notNull(),
  quantity: int("quantity").notNull(),
  value: decimal("value", { precision: 15, scale: 2 }),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type QuotaHistory = typeof quotaHistory.$inferSelect;
export type InsertQuotaHistory = typeof quotaHistory.$inferInsert;

/**
 * Transferências de cotas entre participantes
 */
export const quotaTransfers = mysqlTable("quotaTransfers", {
  id: int("id").autoincrement().primaryKey(),
  fromParticipantId: int("fromParticipantId").notNull(),
  toParticipantId: int("toParticipantId").notNull(),
  quantity: int("quantity").notNull(),
  value: decimal("value", { precision: 15, scale: 2 }).notNull(),
  transferDate: date("transferDate").notNull(),
  status: mysqlEnum("status", ["pending", "approved", "completed", "rejected"]).default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type QuotaTransfer = typeof quotaTransfers.$inferSelect;
export type InsertQuotaTransfer = typeof quotaTransfers.$inferInsert;

/**
 * Adiantamentos de comissão para corretores
 */
export const advances = mysqlTable("advances", {
  id: int("id").autoincrement().primaryKey(),
  brokerName: varchar("brokerName", { length: 255 }).notNull(),
  brokerEmail: varchar("brokerEmail", { length: 320 }),
  brokerPhone: varchar("brokerPhone", { length: 20 }),
  commissionValue: decimal("commissionValue", { precision: 15, scale: 2 }).notNull(),
  propertyType: mysqlEnum("propertyType", ["land", "construction"]).notNull(),
  taxRate: decimal("taxRate", { precision: 5, scale: 2 }).notNull(),
  advanceValue: decimal("advanceValue", { precision: 15, scale: 2 }).notNull(),
  advanceDate: date("advanceDate").notNull(),
  expectedReceiptDate: date("expectedReceiptDate").notNull(),
  paymentDate: date("paymentDate"),
  status: mysqlEnum("status", ["open", "overdue", "paid", "cancelled"]).default("open").notNull(),
  contractUrl: varchar("contractUrl", { length: 1024 }),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Advance = typeof advances.$inferSelect;
export type InsertAdvance = typeof advances.$inferInsert;

/**
 * Movimentações financeiras do fundo
 */
export const financialMovements = mysqlTable("financialMovements", {
  id: int("id").autoincrement().primaryKey(),
  type: mysqlEnum("type", ["income", "expense", "distribution"]).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  description: text("description").notNull(),
  value: decimal("value", { precision: 15, scale: 2 }).notNull(),
  relatedAdvanceId: int("relatedAdvanceId"),
  relatedFormId: int("relatedFormId"),
  movementDate: date("movementDate").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FinancialMovement = typeof financialMovements.$inferSelect;
export type InsertFinancialMovement = typeof financialMovements.$inferInsert;

/**
 * Formulários de destino e retorno de investimento
 */
export const investmentForms = mysqlTable("investmentForms", {
  id: int("id").autoincrement().primaryKey(),
  formType: mysqlEnum("formType", ["destination", "return"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: longtext("description"),
  totalValue: decimal("totalValue", { precision: 15, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["draft", "pending_signatures", "signed", "archived"]).default("draft").notNull(),
  createdBy: int("createdBy").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  completedAt: timestamp("completedAt"),
});

export type InvestmentForm = typeof investmentForms.$inferSelect;
export type InsertInvestmentForm = typeof investmentForms.$inferInsert;

/**
 * Assinaturas digitais nos formulários
 */
export const formSignatures = mysqlTable("formSignatures", {
  id: int("id").autoincrement().primaryKey(),
  formId: int("formId").notNull(),
  participantId: int("participantId").notNull(),
  signed: boolean("signed").default(false).notNull(),
  signedAt: timestamp("signedAt"),
  ipAddress: varchar("ipAddress", { length: 45 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FormSignature = typeof formSignatures.$inferSelect;
export type InsertFormSignature = typeof formSignatures.$inferInsert;

/**
 * Documentos e anexos
 */
export const documents = mysqlTable("documents", {
  id: int("id").autoincrement().primaryKey(),
  formId: int("formId"),
  advanceId: int("advanceId"),
  fileName: varchar("fileName", { length: 255 }).notNull(),
  fileUrl: varchar("fileUrl", { length: 1024 }).notNull(),
  fileType: varchar("fileType", { length: 50 }),
  fileSize: int("fileSize"),
  documentType: varchar("documentType", { length: 100 }),
  uploadedBy: int("uploadedBy").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Document = typeof documents.$inferSelect;
export type InsertDocument = typeof documents.$inferInsert;

/**
 * Distribuição anual de lucros
 */
export const profitDistributions = mysqlTable("profitDistributions", {
  id: int("id").autoincrement().primaryKey(),
  year: int("year").notNull(),
  totalProfit: decimal("totalProfit", { precision: 15, scale: 2 }).notNull(),
  totalQuotas: int("totalQuotas").notNull(),
  profitPerQuota: decimal("profitPerQuota", { precision: 15, scale: 2 }).notNull(),
  distributionDate: date("distributionDate").notNull(),
  status: mysqlEnum("status", ["pending", "approved", "distributed", "cancelled"]).default("pending").notNull(),
  approvedBy: int("approvedBy"),
  approvedAt: timestamp("approvedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ProfitDistribution = typeof profitDistributions.$inferSelect;
export type InsertProfitDistribution = typeof profitDistributions.$inferInsert;

/**
 * Detalhes da distribuição de lucros por participante
 */
export const profitDistributionDetails = mysqlTable("profitDistributionDetails", {
  id: int("id").autoincrement().primaryKey(),
  distributionId: int("distributionId").notNull(),
  participantId: int("participantId").notNull(),
  quotasHeld: int("quotasHeld").notNull(),
  profitAmount: decimal("profitAmount", { precision: 15, scale: 2 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ProfitDistributionDetail = typeof profitDistributionDetails.$inferSelect;
export type InsertProfitDistributionDetail = typeof profitDistributionDetails.$inferInsert;

/**
 * Notificações do sistema
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["overdue_advance", "pending_signature", "distribution", "system"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  relatedEntityId: int("relatedEntityId"),
  read: boolean("read").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  readAt: timestamp("readAt"),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Auditoria de operações
 */
export const auditLog = mysqlTable("auditLog", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  action: varchar("action", { length: 100 }).notNull(),
  entityType: varchar("entityType", { length: 100 }).notNull(),
  entityId: int("entityId"),
  changes: longtext("changes"),
  ipAddress: varchar("ipAddress", { length: 45 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AuditLog = typeof auditLog.$inferSelect;
export type InsertAuditLog = typeof auditLog.$inferInsert;

/**
 * Configurações do fundo
 */
export const fundSettings = mysqlTable("fundSettings", {
  id: int("id").autoincrement().primaryKey(),
  quotaValue: decimal("quotaValue", { precision: 15, scale: 2 }).default("5000.00").notNull(),
  landTaxRate: decimal("landTaxRate", { precision: 5, scale: 2 }).default("5.00").notNull(),
  constructionTaxRate: decimal("constructionTaxRate", { precision: 5, scale: 2 }).default("15.00").notNull(),
  fundName: varchar("fundName", { length: 255 }).default("Fundo de Investimento 7 CG").notNull(),
  fundDescription: text("fundDescription"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FundSettings = typeof fundSettings.$inferSelect;
export type InsertFundSettings = typeof fundSettings.$inferInsert;
