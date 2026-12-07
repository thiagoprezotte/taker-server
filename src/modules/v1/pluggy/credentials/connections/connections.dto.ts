import { z } from "zod";
import { createZodDto, toOpenApiSchema } from "../../../../../core/dto/zod-dto";

export const connectionDtoSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  credentialId: z.string(),
  externalId: z.string(),
  name: z.string(),
});

const postConnectionsBody = z.object({
  externalId: z.string().min(1),
  name: z.string().min(1),
});
export class PostConnectionsBodyDto extends createZodDto(postConnectionsBody) {}
export const postConnectionsBodySchema = toOpenApiSchema(postConnectionsBody);
export const postConnectionsResponseSchema = toOpenApiSchema(connectionDtoSchema);

const investmentDtoSchema = z.object({
  externalId: z.string(),
  name: z.string(),
  balance: z.number(),
  date: z.string(),
});
export const getConnectionInvestmentsByIdResponseSchema = toOpenApiSchema(z.array(investmentDtoSchema));

const getConnectionInvestmentsByIdParams = z.object({
  id: z.string(),
});
export class GetConnectionInvestmentsByIdParamsDto extends createZodDto(getConnectionInvestmentsByIdParams) {}

const postConnectionMatchesByIdBody = z.object({
  matches: z.array(
    z.object({
      externalId: z.string(),
      topicId: z.string(),
    })
  ),
});
export class PostConnectionMatchesByIdBodyDto extends createZodDto(postConnectionMatchesByIdBody) {}
export const postConnectionMatchesByIdBodySchema = toOpenApiSchema(postConnectionMatchesByIdBody);

const postConnectionMatchesByIdParams = z.object({
  id: z.string(),
});
export class PostConnectionMatchesByIdParamsDto extends createZodDto(postConnectionMatchesByIdParams) {}
