import { z } from "zod";
import { createZodDto, toOpenApiSchema } from "../../../../core/dto/zod-dto";
import { connectionDtoSchema } from "./connections/connections.dto";

const credentialDtoSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  userId: z.string(),
  clientId: z.string(),
  connections: z.array(connectionDtoSchema),
});
export const getCredentialResponseSchema = toOpenApiSchema(credentialDtoSchema);

const postCredentialBody = z.object({
  clientId: z.string().min(1),
  clientSecret: z.string().min(1),
});
export class PostCredentialBodyDto extends createZodDto(postCredentialBody) {}
export const postCredentialBodySchema = toOpenApiSchema(postCredentialBody);
export const postCredentialResponseSchema = toOpenApiSchema(credentialDtoSchema);

const connectTokenDtoSchema = z.object({
  accessToken: z.string(),
});
export const postConnectTokensResponseSchema = toOpenApiSchema(connectTokenDtoSchema);
