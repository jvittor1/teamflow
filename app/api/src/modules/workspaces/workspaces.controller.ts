import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { WorkspacesService } from './workspaces.service.js';
import type { CreateWorkspaceDto } from './dto/create-workspace.dto.js';
import type { UpdateWorkspaceDto } from './dto/update-workspace.dto.js';

@Controller('workspaces')
export class WorkspacesController {
  constructor(private readonly workspacesService: WorkspacesService) {}

  @Get()
  findAll() {
    return this.workspacesService.findAll();
  }

  @Get(':id')
  findById(@Param('id', ParseUUIDPipe) id: string) {
    return this.workspacesService.findById(id);
  }

  @Post()
  createWorkspace(@Body() data: CreateWorkspaceDto) {
    return this.workspacesService.createWorkspace(data.userId, data);
  }

  @Patch(':id')
  updateWorkspace(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdateWorkspaceDto,
  ) {
    return this.workspacesService.updateWorkspace(id, data);
  }

  @Delete(':id')
  deleteWorkspace(@Param('id', ParseUUIDPipe) id: string) {
    return this.workspacesService.deleteWorkspace(id);
  }
}
