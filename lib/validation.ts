import { z } from "zod";

export const MerchantCreateSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters")
    .trim(),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email format")
    .toLowerCase()
    .refine(
      (email) => {
        // Check for valid email pattern with proper domain
        const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
        return emailRegex.test(email);
      },
      { message: "Email must have a valid domain (e.g., user@example.com)" }
    )
    .refine(
      (email) => {
        // Require at least one letter in the username part (before @)
        const username = email.split('@')[0];
        return /[a-z]/.test(username);
      },
      { message: "Email username must contain at least one letter" }
    )
    .refine(
      (email) => {
        // Prevent common typos in popular domains
        const domain = email.split('@')[1];
        const commonTypos = ['gmial.com', 'gmai.com', 'yahooo.com', 'hotmial.com'];
        return !commonTypos.includes(domain);
      },
      { message: "Please check your email domain for typos" }
    )
});

export const TransactionStatusEnum = z.enum(["SUCCESS", "FAILED", "PENDING"]);

export const TransactionCreateSchema = z.object({
  merchantId: z.string().uuid("Invalid merchantId"),
  amount: z
    .number({
      invalid_type_error: "Amount must be a number"
    })
    .gt(0, "Amount must be greater than zero"),
  status: TransactionStatusEnum,
  currency: z.string().min(1).default("INR")
});

export const PaginationSchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => {
      const n = Number(val ?? "1");
      return Number.isNaN(n) || n < 1 ? 1 : n;
    }),
  limit: z
    .string()
    .optional()
    .transform((val) => {
      const n = Number(val ?? "10");
      if (Number.isNaN(n) || n <= 0) return 10;
      return n > 100 ? 100 : n;
    })
});

export const TransactionFilterSchema = z.object({
  status: TransactionStatusEnum.optional(),
  from: z
    .string()
    .optional()
    .transform((val) => (val ? new Date(val) : undefined)),
  to: z
    .string()
    .optional()
    .transform((val) => (val ? new Date(val) : undefined))
});

export type MerchantCreateInput = z.infer<typeof MerchantCreateSchema>;
export type TransactionCreateInput = z.infer<typeof TransactionCreateSchema>;
