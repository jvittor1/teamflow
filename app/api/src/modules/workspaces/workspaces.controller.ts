import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { WorkspacesService } from './workspaces.service.js';
import type { CreateWorkspaceDto } from './dto/create-workspace.dto.js';
import type { UpdateWorkspaceDto } from './dto/update-workspace.dto.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import type { AuthenticatedUser } from '../../auth/types/authenticated-user.js';
import { CurrentUser } from '../../auth/decorators/current-user.decorator.js';

@UseGuards(JwtAuthGuard)
@Controller('workspaces')
export class WorkspacesController {
  constructor(private readonly workspacesService: WorkspacesService) {}

  @Get()
  findAll(@CurrentUser() actor: AuthenticatedUser) {
    return this.workspacesService.findAll(actor.id);
  }

  @Get(':id')
  findById(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() actor: AuthenticatedUser,
  ) {
    return this.workspacesService.findById(id, actor.id);
  }

  @Post()
  createWorkspace(
    @Body() data: CreateWorkspaceDto,
    @CurrentUser() actor: AuthenticatedUser,
  ) {
    return this.workspacesService.createWorkspace(actor.id, data);
  }

  @Patch(':id')
  updateWorkspace(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdateWorkspaceDto,
    @CurrentUser() actor: AuthenticatedUser,
  ) {
    return this.workspacesService.updateWorkspace(id, data, actor.id);
  }

  @Delete(':id')
  deleteWorkspace(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() actor: AuthenticatedUser,
  ) {
    return this.workspacesService.deleteWorkspace(id, actor.id);
  }
}
