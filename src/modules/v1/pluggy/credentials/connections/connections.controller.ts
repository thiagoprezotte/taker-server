import { Body, Controller, Get, HttpCode, Param, Post, UseGuards } from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";
import { ConnectionsService } from "./connections.service";
import { AuthGuard } from "../../../../../core/guards/auth.guard";
import { Me } from "../../../../../core/decorators/me.decorator";
import { TAuthUser } from "../../../../../core/types/auth.types";
import {
  GetConnectionInvestmentsByIdParamsDto,
  getConnectionInvestmentsByIdResponseSchema,
  PostConnectionMatchesByIdBodyDto,
  postConnectionMatchesByIdBodySchema,
  PostConnectionMatchesByIdParamsDto,
  PostConnectionsBodyDto,
  postConnectionsBodySchema,
  postConnectionsResponseSchema,
} from "./connections.dto";

@ApiTags("Pluggy Connections")
@ApiBearerAuth("bearerAuth")
@UseGuards(AuthGuard)
@Controller("pluggy/connections")
export class ConnectionsController {
  constructor(private readonly service: ConnectionsService) {}

  @Post()
  @ApiOperation({ summary: "Register a connection created by the Pluggy Connect widget" })
  @ApiBody({ schema: postConnectionsBodySchema })
  @ApiCreatedResponse({ schema: postConnectionsResponseSchema })
  create(@Me() user: TAuthUser, @Body() body: PostConnectionsBodyDto) {
    const { externalId, name } = body;
    return this.service.create({ userId: user.id, externalId, name });
  }

  @Get(":id/investments")
  @ApiOperation({ summary: "Fetch the investments of a connection from Pluggy" })
  @ApiOkResponse({ schema: getConnectionInvestmentsByIdResponseSchema })
  searchInvestments(@Me() user: TAuthUser, @Param() params: GetConnectionInvestmentsByIdParamsDto) {
    return this.service.searchInvestments({ id: params.id, userId: user.id });
  }

  @Post(":id/matches")
  @HttpCode(204)
  @ApiOperation({ summary: "Match the investments of a connection to topics and record their snapshots" })
  @ApiBody({ schema: postConnectionMatchesByIdBodySchema })
  @ApiNoContentResponse()
  async match(
    @Me() user: TAuthUser,
    @Param() params: PostConnectionMatchesByIdParamsDto,
    @Body() body: PostConnectionMatchesByIdBodyDto
  ) {
    await this.service.match({ id: params.id, userId: user.id, matches: body.matches });
  }
}
