import { z } from "zod";

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20)
});

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;

export function getPagination(input: { page?: unknown; limit?: unknown }): { skip: number; take: number } {
  const parsed = paginationQuerySchema.parse(input);
  const skip = (parsed.page - 1) * parsed.limit;
  return { skip, take: parsed.limit };
}
