import * as z from "zod";

export const bookingQuerySchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const createBookingSchema = z.object({
  title: z
    .string()
    .min(5, "Title must be at least 5 characters")
    .max(175, "Tile must be at most 175 characters"),
  roomId: z.number().int().positive(),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
});

export const updateBookingSchema = z
  .object({
    title: z
      .string()
      .min(5, "Title must be at least 5 characters")
      .max(175, "Tile must be at most 175 characters"),
    roomId: z.number().int().positive(),
    startTime: z.coerce.date(),
    endTime: z.coerce.date(),
    isCancel: z.boolean(),
  })
  .partial();
