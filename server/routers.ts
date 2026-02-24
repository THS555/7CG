import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import * as db from "./db";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    changePassword: protectedProcedure
      .input(z.object({
        currentPassword: z.string().min(1),
        newPassword: z.string().min(6),
      }))
      .mutation(async ({ input, ctx }) => {
        await db.updateUserPassword(ctx.user.id, input.newPassword);
        return { success: true };
      }),
    loginWithEmail: publicProcedure
      .input(z.object({
        email: z.string().email(),
        password: z.string().min(1),
      }))
      .mutation(async ({ input, ctx }) => {
        const bcrypt = require('bcryptjs');
        const user = await db.getUserByEmail(input.email);
        if (!user) {
          throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Email ou senha incorretos' });
        }
        const isPasswordValid = await bcrypt.compare(input.password, user.passwordHash || '');
        if (!isPasswordValid) {
          throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Email ou senha incorretos' });
        }
        return { success: true, user };
      }),
  }),

  // Participants routes
  participants: router({
    list: protectedProcedure.query(async () => {
      return db.getAllParticipants();
    }),

    get: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getParticipantById(input.id);
      }),

    create: adminProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        cpf: z.string().optional(),
        totalQuotas: z.number().int().min(1),
        entryDate: z.string(),
      }))
      .mutation(async ({ input }) => {
        // Validate quota is multiple of 1 (each quota is R$ 5.000)
        if (input.totalQuotas % 1 !== 0) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Quotas must be whole numbers' });
        }
        return db.createParticipant(input);
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        cpf: z.string().optional(),
        totalQuotas: z.number().int().optional(),
        exitDate: z.string().optional(),
        status: z.enum(['active', 'inactive', 'pending']).optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateParticipant(id, data);
      }),
  }),

  // Advances routes
  advances: router({
    list: protectedProcedure.query(async () => {
      return db.getAllAdvances();
    }),

    get: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getAdvanceById(input.id);
      }),

    create: adminProcedure
      .input(z.object({
        brokerName: z.string().min(1),
        brokerEmail: z.string().email().optional(),
        brokerPhone: z.string().optional(),
        commissionValue: z.string().regex(/^\d+(\.\d{2})?$/),
        propertyType: z.enum(['land', 'construction']),
        advanceDate: z.string(),
        expectedReceiptDate: z.string(),
        contractUrl: z.string().optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // Validate commission value
        const value = parseFloat(input.commissionValue);
        if (value <= 0) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Commission value must be greater than 0' });
        }

        return db.createAdvance(input);
      }),

    updateStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['open', 'overdue', 'paid', 'cancelled']),
        paymentDate: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const paymentDate = input.paymentDate ? new Date(input.paymentDate) : undefined;
        return db.updateAdvanceStatus(input.id, input.status, paymentDate);
      }),
  }),

  // Investment Forms routes
  forms: router({
    list: protectedProcedure.query(async () => {
      return db.getAllForms();
    }),

    get: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getFormById(input.id);
      }),

    create: adminProcedure
      .input(z.object({
        formType: z.enum(['destination', 'return']),
        title: z.string().min(1),
        description: z.string().optional(),
        totalValue: z.string().regex(/^\d+(\.\d{2})?$/),
      }))
      .mutation(async ({ input, ctx }) => {
        const result = await db.createForm(input, ctx.user.id);
        
        // Create signature records for all participants
        const participants = await db.getAllParticipants();
        // TODO: Create signature records
        
        return result;
      }),

    getSignatures: protectedProcedure
      .input(z.object({ formId: z.number() }))
      .query(async ({ input }) => {
        return db.getFormSignatures(input.formId);
      }),

    sign: protectedProcedure
      .input(z.object({
        formId: z.number(),
        participantId: z.number(),
      }))
      .mutation(async ({ input, ctx }) => {
        // Verify user is admin or the participant
        if (ctx.user.role !== 'admin' && ctx.user.id !== input.participantId) {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Cannot sign form for another participant' });
        }

        return db.signForm(input.formId, input.participantId);
      }),
  }),

  // Financial Movements routes
  movements: router({
    list: protectedProcedure.query(async () => {
      return db.getAllFinancialMovements();
    }),

    add: adminProcedure
      .input(z.object({
        type: z.enum(['income', 'expense', 'distribution']),
        category: z.string().min(1),
        description: z.string().min(1),
        value: z.string().regex(/^\d+(\.\d{2})?$/),
        relatedAdvanceId: z.number().optional(),
        relatedFormId: z.number().optional(),
        movementDate: z.string(),
      }))
      .mutation(async ({ input }) => {
        return db.addFinancialMovement(input);
      }),
  }),

  // Profit Distribution routes
  profitDistribution: router({
    getByYear: protectedProcedure
      .input(z.object({ year: z.number() }))
      .query(async ({ input }) => {
        return db.getProfitDistributionByYear(input.year);
      }),

    create: adminProcedure
      .input(z.object({
        year: z.number(),
        totalProfit: z.string().regex(/^\d+(\.\d{2})?$/),
        totalQuotas: z.number().int(),
        distributionDate: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        // Check if distribution already exists for this year
        const existing = await db.getProfitDistributionByYear(input.year);
        if (existing) {
          throw new TRPCError({ code: 'CONFLICT', message: 'Profit distribution already exists for this year' });
        }

        return db.createProfitDistribution(input);
      }),
  }),

  // Notifications routes
  notifications: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserNotifications(ctx.user.id);
    }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteNotification(input.id);
      }),

    markAsRead: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return db.markNotificationAsRead(input.id);
      }),
  }),

  // Dashboard routes
  dashboard: router({
    stats: protectedProcedure.query(async () => {
      return db.getDashboardStats();
    }),
  }),

  // Fund Settings routes
  settings: router({
    get: protectedProcedure.query(async () => {
      const settings = await db.getFundSettings();
      if (!settings) {
        await db.initializeFundSettings();
        return db.getFundSettings();
      }
      return settings;
    }),
  }),

  // Users routes
  users: router({
    list: adminProcedure.query(async () => {
      return db.getAllUsers();
    }),

    get: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getUserById(input.id);
      }),

    create: adminProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
        password: z.string().min(6),
        role: z.enum(["admin", "user"]),
      }))
      .mutation(async ({ input }) => {
        const existing = await db.getUserByEmail(input.email);
        if (existing) {
          throw new TRPCError({ code: "CONFLICT", message: "Email already registered" });
        }
        return db.createUser(input);
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().min(1).optional(),
        email: z.string().email().optional(),
        password: z.string().min(6).optional(),
        role: z.enum(["admin", "user"]).optional(),
      }))
      .mutation(async ({ input }) => {
        return db.updateUser(input.id, input);
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (input.id === ctx.user.id) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Cannot delete your own user" });
        }
        return db.deleteUser(input.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;
