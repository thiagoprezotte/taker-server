import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from "@nestjs/swagger";
import { TopicsService } from "./topics.service";
import { AuthGuard } from "../../../../core/guards/auth.guard";
import { Me } from "../../../../core/decorators/me.decorator";
import { TAuthUser } from "../../../../core/types/auth.types";
import {
  DeleteTopicsByIdParamsDto,
  GetTopicsByIdParamsDto,
  getTopicsByIdResponseSchema,
  GetTopicSummariesByIdParamsDto,
  GetTopicSummariesByIdQueryDto,
  getTopicSummariesByIdResponseSchema,
  GetTopicsQueryDto,
  getTopicsResponseSchema,
  PostTopicsBodyDto,
  postTopicsBodySchema,
  postTopicsResponseSchema,
  PutTopicsBodyDto,
  putTopicsBodySchema,
  PutTopicsByIdParamsDto,
  putTopicsResponseSchema,
} from "./topics.dto";

@ApiTags("Topics")
@ApiBearerAuth("bearerAuth")
@UseGuards(AuthGuard)
@Controller("investments/topics")
export class TopicsController {
  constructor(private readonly service: TopicsService) {}

  @Get()
  @ApiOperation({ summary: "List a page of the topics of the current user" })
  @ApiQuery({ name: "page", required: false, example: 1 })
  @ApiQuery({ name: "pageSize", required: false, example: 20 })
  @ApiOkResponse({ schema: getTopicsResponseSchema })
  list(@Me() user: TAuthUser, @Query() query: GetTopicsQueryDto) {
    return this.service.searchAll({ userId: user.id, page: query.page, pageSize: query.pageSize });
  }

  @Get(":id")
  @ApiOperation({ summary: "Get topic by ID" })
  @ApiOkResponse({ schema: getTopicsByIdResponseSchema })
  getById(@Me() user: TAuthUser, @Param() params: GetTopicsByIdParamsDto) {
    return this.service.find({ id: params.id, userId: user.id });
  }

  @Get(":id/summary")
  @ApiOperation({ summary: "Get topic summary by ID" })
  @ApiQuery({ name: "from", required: false, example: "2025-01" })
  @ApiQuery({ name: "to", required: false, example: "2025-12" })
  @ApiOkResponse({ schema: getTopicSummariesByIdResponseSchema })
  getSummaryById(
    @Me() user: TAuthUser,
    @Param() params: GetTopicSummariesByIdParamsDto,
    @Query() query: GetTopicSummariesByIdQueryDto
  ) {
    return this.service.summarize({ id: params.id, userId: user.id, from: query.from, to: query.to });
  }

  @Post()
  @ApiOperation({ summary: "Create a topic" })
  @ApiBody({ schema: postTopicsBodySchema })
  @ApiCreatedResponse({ schema: postTopicsResponseSchema })
  create(@Me() user: TAuthUser, @Body() body: PostTopicsBodyDto) {
    const { name, type, details } = body;
    return this.service.create({ userId: user.id, name, type, details });
  }

  @Put(":id")
  @ApiOperation({ summary: "Update a topic's name and/or details" })
  @ApiBody({ schema: putTopicsBodySchema })
  @ApiOkResponse({ schema: putTopicsResponseSchema })
  update(
    @Me() user: TAuthUser,
    @Param() params: PutTopicsByIdParamsDto,
    @Body() body: PutTopicsBodyDto
  ) {
    return this.service.update({ id: params.id, userId: user.id, ...body });
  }

  @Delete(":id")
  @HttpCode(204)
  @ApiOperation({ summary: "Delete a topic" })
  @ApiNoContentResponse()
  async remove(@Me() user: TAuthUser, @Param() params: DeleteTopicsByIdParamsDto) {
    await this.service.delete({ id: params.id, userId: user.id });
  }
}
