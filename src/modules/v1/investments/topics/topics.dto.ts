import { z } from "zod";
import { createZodDto, toOpenApiSchema } from "../../../../core/dto/zod-dto";
import { TopicType } from "./topics.entity";
import { TransactionType } from "./transactions/transactions.entity";

const snapshotDtoSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  date: z.string(),
  value: z.number(),
  amount: z.number().nullable(),
});

const topicDtoSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  userId: z.string(),
  name: z.string(),
  type: z.enum(TopicType),
  details: z.record(z.string(), z.any()).nullable(),
  externalId: z.string().nullable(),
});

const transactionDtoSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  snapshotId: z.string().nullable(),
  date: z.string(),
  type: z.enum(TransactionType),
  value: z.number(),
  amount: z.number().nullable(),
});

const topicWithRelationsDtoSchema = topicDtoSchema.extend({
  snapshots: z.array(snapshotDtoSchema),
  transactions: z.array(transactionDtoSchema),
});
export const getTopicsByIdResponseSchema = toOpenApiSchema(
  topicWithRelationsDtoSchema
);

const topicListItemDtoSchema = topicDtoSchema.extend({
  currentValue: z.number().nullable(),
});

const getTopicsQuery = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20),
});
export class GetTopicsQueryDto extends createZodDto(getTopicsQuery) {}

const getTopicsResponse = z.object({
  topics: z.array(topicListItemDtoSchema),
  total: z.number(),
});
export const getTopicsResponseSchema = toOpenApiSchema(getTopicsResponse);

const postTopicsBody = z.object({
  name: z.string().min(1),
  type: z.enum(TopicType),
  details: z.record(z.string(), z.any()).nullable(),
});
export class PostTopicsBodyDto extends createZodDto(postTopicsBody) {}
export const postTopicsBodySchema = toOpenApiSchema(postTopicsBody);
export const postTopicsResponseSchema = toOpenApiSchema(topicDtoSchema);

const putTopicsBody = z.object({
  name: z.string().min(1).optional(),
  details: z.record(z.string(), z.any()).nullable().optional(),
});
export class PutTopicsBodyDto extends createZodDto(putTopicsBody) {}
export const putTopicsBodySchema = toOpenApiSchema(putTopicsBody);
export const putTopicsResponseSchema = toOpenApiSchema(topicDtoSchema);

const putTopicsByIdParams = z.object({
  id: z.string(),
});
export class PutTopicsByIdParamsDto extends createZodDto(putTopicsByIdParams) {}

const getTopicsByIdParams = z.object({
  id: z.string(),
});
export class GetTopicsByIdParamsDto extends createZodDto(getTopicsByIdParams) {}

export const performanceDtoSchema = z.object({
  monthly: z.number(),
  yearly: z.number(),
});

export const movementDtoSchema = z.object({
  date: z.string(),
  value: z.number(),
});

export const monthlySummaryDtoSchema = z.object({
  startDate: z.string(),
  endDate: z.string(),
  totalDays: z.number(),
  startValue: z.number(),
  endValue: z.number(),
  balance: z.number(),
  result: z.number(),
  accumulatedResult: z.number(),
  capitalDays: z.number(),
  performance: performanceDtoSchema,
  movements: z.array(movementDtoSchema),
});

export const evolutionPointDtoSchema = z.object({
  date: z.string(),
  value: z.number(),
  movement: z.number().nullable(),
});

export const calendarMonthDtoSchema = z.object({
  month: z.string(),
  result: z.number(),
  movements: z.number(),
  measured: z.boolean(),
});

const summaryDtoSchema = z.object({
  currentValue: z.number().nullable(),
  currentAmount: z.number().nullable(),
  mostRecentDate: z.string().nullable(),
  deposits: z.number(),
  withdrawals: z.number(),
  result: z.number().nullable(),
  totalDays: z.number(),
  capitalDays: z.number(),
  performance: performanceDtoSchema,
  months: z.array(monthlySummaryDtoSchema),
  evolution: z.array(evolutionPointDtoSchema),
  calendar: z.array(calendarMonthDtoSchema),
});
export const getTopicSummariesByIdResponseSchema = toOpenApiSchema(summaryDtoSchema);

const getTopicSummariesByIdParams = z.object({
  id: z.string(),
});
export class GetTopicSummariesByIdParamsDto extends createZodDto(getTopicSummariesByIdParams) {}

const monthKey = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Expected YYYY-MM");

export const periodQuery = z.object({
  from: monthKey.optional(),
  to: monthKey.optional(),
});
export class GetTopicSummariesByIdQueryDto extends createZodDto(periodQuery) {}

const deleteTopicsByIdParams = z.object({
  id: z.string(),
});
export class DeleteTopicsByIdParamsDto extends createZodDto(deleteTopicsByIdParams) {}
