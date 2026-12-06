import { z } from "zod";
import { createZodDto, toOpenApiSchema } from "../../../../core/dto/zod-dto";
import { TopicType } from "../topics/topics.entity";
import {
  calendarMonthDtoSchema,
  evolutionPointDtoSchema,
  monthlySummaryDtoSchema,
  movementDtoSchema,
  performanceDtoSchema,
  periodQuery,
} from "../topics/topics.dto";

const cashFlowDtoSchema = z.object({
  month: z.string(),
  deposits: z.number(),
  withdrawals: z.number(),
  balance: z.number(),
  movements: z.number(),
});

const walletSliceDtoSchema = z.object({
  topics: z.number(),
  openingValue: z.number(),
  currentValue: z.number(),
  deposits: z.number(),
  withdrawals: z.number(),
  investedCapital: z.number(),
  result: z.number(),
  totalDays: z.number(),
  capitalDays: z.number(),
  performance: performanceDtoSchema,
  months: z.array(monthlySummaryDtoSchema),
  evolution: z.array(evolutionPointDtoSchema),
  cashFlow: z.array(cashFlowDtoSchema),
});

const walletSegmentDtoSchema = walletSliceDtoSchema.extend({
  type: z.enum(TopicType),
  share: z.number(),
});

const walletPositionDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(TopicType),
  currentValue: z.number(),
  currentAmount: z.number().nullable(),
  mostRecentDate: z.string().nullable(),
  deposits: z.number(),
  withdrawals: z.number(),
  investedCapital: z.number(),
  result: z.number(),
  totalDays: z.number(),
  capitalDays: z.number(),
  performance: performanceDtoSchema,
  share: z.number(),
});

const walletMovementDtoSchema = movementDtoSchema.extend({
  topicId: z.string(),
  topicName: z.string(),
  topicType: z.enum(TopicType),
});

const walletDtoSchema = walletSliceDtoSchema.extend({
  segments: z.array(walletSegmentDtoSchema),
  positions: z.array(walletPositionDtoSchema),
  movements: z.array(walletMovementDtoSchema),
  calendar: z.array(calendarMonthDtoSchema),
});

export const getWalletResponseSchema = toOpenApiSchema(walletDtoSchema);

export class GetWalletQueryDto extends createZodDto(periodQuery) {}
