import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../database/database.module.js';
import { WorkspaceMembersController } from './workspace-members.controller.js';
import { WorkspaceMembersService } from './workspace-members.service.js';
import { WorkspacesModule } from '../workspaces/workspaces.module.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [DatabaseModule, UsersModule, WorkspacesModule],
  controllers: [WorkspaceMembersController],
  providers: [WorkspaceMembersService],
  exports: [WorkspaceMembersService],
})
export class WorkspaceMembersModule {}
