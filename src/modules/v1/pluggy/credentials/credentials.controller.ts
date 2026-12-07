import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";
import { CredentialsService } from "./credentials.service";
import { AuthGuard } from "../../../../core/guards/auth.guard";
import { Me } from "../../../../core/decorators/me.decorator";
import { TAuthUser } from "../../../../core/types/auth.types";
import {
  getCredentialResponseSchema,
  postConnectTokensResponseSchema,
  PostCredentialBodyDto,
  postCredentialBodySchema,
  postCredentialResponseSchema,
} from "./credentials.dto";

@ApiTags("Pluggy Credential")
@ApiBearerAuth("bearerAuth")
@UseGuards(AuthGuard)
@Controller("pluggy/credential")
export class CredentialsController {
  constructor(private readonly service: CredentialsService) {}

  @Get()
  @ApiOperation({ summary: "Get the Pluggy credential of the current user with its connections" })
  @ApiOkResponse({ schema: getCredentialResponseSchema })
  get(@Me() user: TAuthUser) {
    return this.service.find({ userId: user.id });
  }

  @Post()
  @ApiOperation({ summary: "Test and save the Pluggy credential of the current user" })
  @ApiBody({ schema: postCredentialBodySchema })
  @ApiCreatedResponse({ schema: postCredentialResponseSchema })
  create(@Me() user: TAuthUser, @Body() body: PostCredentialBodyDto) {
    const { clientId, clientSecret } = body;
    return this.service.create({ userId: user.id, clientId, clientSecret });
  }

  @Post("connect-tokens")
  @ApiOperation({ summary: "Create a connect token for the Pluggy Connect widget" })
  @ApiCreatedResponse({ schema: postConnectTokensResponseSchema })
  createConnectToken(@Me() user: TAuthUser) {
    return this.service.createConnectToken({ userId: user.id });
  }
}
