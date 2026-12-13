import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { WorkspaceMembersService } from './workspace-members.service.js';
import type { AddWorkspaceMemberDto } from './dto/add-workspace-member.dto.js';
import type { UpdateWorkspaceMemberDto } from './dto/update-workspace-member.dto.js';

@Controller('workspace-members')
export class WorkspaceMembersController {
  constructor(
    private readonly workspaceMembersService: WorkspaceMembersService,
  ) {}

  @Get(':workspaceId')
  findAllMembers(
    @Param('workspaceId', ParseUUIDPipe) workspaceId: string,
    @Query('actorId', ParseUUIDPipe) actorId: string,
  ) {
    return this.workspaceMembersService.findAllMembers(workspaceId, actorId);
  }

  @Post(':workspaceId/add')
  addMember(
    @Param('workspaceId', ParseUUIDPipe) workspaceId: string,
    @Body() data: AddWorkspaceMemberDto,
  ) {
    return this.workspaceMembersService.addMember(
      workspaceId,
      data,
      data.actorId,
    );
  }

  @Delete(':workspaceId/:userId/remove')
  removeMember(
    @Param('workspaceId', ParseUUIDPipe) workspaceId: string,
    @Param('userId', ParseUUIDPipe) userId: string,
    @Body('actorId', ParseUUIDPipe) actorId: string,
  ) {
    return this.workspaceMembersService.removeMember(
      workspaceId,
      userId,
      actorId,
    );
  }

  @Patch(':workspaceId/:userId/update-role')
  updateMemberRole(
    @Param('workspaceId', ParseUUIDPipe) workspaceId: string,
    @Param('userId', ParseUUIDPipe) userId: string,
    @Body('actorId', ParseUUIDPipe) actorId: string,
    @Body() data: UpdateWorkspaceMemberDto,
  ) {
    return this.workspaceMembersService.updateMemberRole(
      workspaceId,
      userId,
      data,
      actorId,
    );
  }
}
