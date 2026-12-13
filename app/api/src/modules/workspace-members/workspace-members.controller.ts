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
  UseGuards,
} from '@nestjs/common';
import { WorkspaceMembersService } from './workspace-members.service.js';
import type { AddWorkspaceMemberDto } from './dto/add-workspace-member.dto.js';
import type { UpdateWorkspaceMemberDto } from './dto/update-workspace-member.dto.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import type { AuthenticatedUser } from '../../auth/types/authenticated-user.js';
import { CurrentUser } from '../../auth/decorators/current-user.decorator.js';

@UseGuards(JwtAuthGuard)
@Controller('workspace-members')
export class WorkspaceMembersController {
  constructor(
    private readonly workspaceMembersService: WorkspaceMembersService,
  ) {}

  @Get(':workspaceId')
  findAllMembers(
    @Param('workspaceId', ParseUUIDPipe) workspaceId: string,
    @CurrentUser() actor: AuthenticatedUser,
  ) {
    return this.workspaceMembersService.findAllMembers(workspaceId, actor.id);
  }

  @Post(':workspaceId/add')
  addMember(
    @Param('workspaceId', ParseUUIDPipe) workspaceId: string,
    @Body() data: AddWorkspaceMemberDto,
    @CurrentUser() actor: AuthenticatedUser,
  ) {
    return this.workspaceMembersService.addMember(workspaceId, data, actor.id);
  }

  @Delete(':workspaceId/:userId/remove')
  removeMember(
    @Param('workspaceId', ParseUUIDPipe) workspaceId: string,
    @Param('userId', ParseUUIDPipe) userId: string,
    @CurrentUser() actor: AuthenticatedUser,
  ) {
    return this.workspaceMembersService.removeMember(
      workspaceId,
      userId,
      actor.id,
    );
  }

  @Patch(':workspaceId/:userId/update-role')
  updateMemberRole(
    @Param('workspaceId', ParseUUIDPipe) workspaceId: string,
    @Param('userId', ParseUUIDPipe) userId: string,
    @CurrentUser() actor: AuthenticatedUser,
    @Body() data: UpdateWorkspaceMemberDto,
  ) {
    return this.workspaceMembersService.updateMemberRole(
      workspaceId,
      userId,
      data,
      actor.id,
    );
  }
}
