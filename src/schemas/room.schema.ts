import * as z from "zod";

export const querySchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const roomCreateSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Room name must be at least 1 character")
    .max(255, "Room name must be at most 255 characters"),
  capacity: z
    .number()
    .int("Capacity must be an integer")
    .min(1, "Capacity must be at least 1")
    .optional(),
  geo: z
    .string()
    .trim()
    .max(255, "Location must be at most 255 characters")
    .optional(),
});

export const roomEditSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Room name must be at least 1 character")
      .max(255, "Room name must be at most 255 characters"),
    capacity: z
      .number()
      .int("Capacity must be an integer")
      .min(1, "Capacity must be at least 1"),
    geo: z.string().trim().max(255, "Location must be at most 255 characters"),
    isActive: z.boolean(),
  })
  .partial();
