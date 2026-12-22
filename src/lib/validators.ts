import { z } from "zod";

const phone = z.string().trim().regex(/^[+0-9][0-9\s-]{7,15}$/, "Enter a valid phone number");
export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.email("Enter a valid email").transform((s) => s.toLowerCase()),
  phone: phone.optional().or(z.literal("").transform(() => undefined)),
  password: z.string().min(8, "Use at least 8 characters").max(128),
});
export const loginSchema = z.object({ email: z.email().transform((s) => s.toLowerCase()), password: z.string().min(1).max(128) });
export const profileSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: phone.nullable().optional().or(z.literal("").transform(() => null)),
  city: z.string().trim().max(80).nullable().optional(),
  emergencyContact: z.string().trim().max(120).nullable().optional(),
  marketingOptIn: z.boolean().optional(),
});
export const passwordSchema = z.object({ current: z.string().min(1), next: z.string().min(8).max(128) });

export const participantSchema = z.object({
  fullName: z.string().trim().min(2, "Name required").max(80),
  age: z.coerce.number().int().min(1, "Age required").max(100),
  gender: z.string().trim().max(20).optional().nullable(),
  phone: z.string().trim().max(20).optional().nullable(),
  email: z.union([z.email(), z.literal("")]).optional().nullable(),
  idType: z.string().trim().max(30).optional().nullable(),
  idNumber: z.string().trim().max(40).optional().nullable(),
  dietary: z.string().trim().max(120).optional().nullable(),
  medicalNotes: z.string().trim().max(500).optional().nullable(),
});
export const bookingSchema = z.object({
  eventId: z.string().min(1),
  participants: z.array(participantSchema).min(1, "Add at least one participant").max(12, "Up to 12 participants per booking"),
  notes: z.string().trim().max(500).optional().nullable(),
});
export const verifyPaymentSchema = z.object({
  bookingId: z.string().min(1),
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});
export const cancelSchema = z.object({ reason: z.string().trim().min(5, "Tell us briefly why").max(500) });
export const reviewSchema = z.object({
  eventId: z.string().min(1), rating: z.coerce.number().int().min(1).max(5),
  title: z.string().trim().max(100).optional().nullable(), body: z.string().trim().min(10, "Share a little more (10+ characters)").max(2000),
});
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80), email: z.email(), phone: z.string().trim().max(20).optional().nullable(),
  subject: z.string().trim().max(120).optional().nullable(), message: z.string().trim().min(10, "Message is too short").max(3000),
});
export const newsletterSchema = z.object({ email: z.email("Enter a valid email").transform((s) => s.toLowerCase()) });
export const submissionSchema = z.object({
  url: z.string().regex(/^(https:\/\/|\/uploads\/)/, "Upload a file first"),
  type: z.enum(["IMAGE", "VIDEO"]), caption: z.string().trim().max(200).optional().nullable(), eventId: z.string().optional().nullable(),
});
