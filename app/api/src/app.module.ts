import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { WorkspacesModule } from './modules/workspaces/workspaces.module.js';
import { WorkspaceMembersController } from './modules/workspace-members/workspace-members.controller.js';
import { WorkspaceMembersService } from './modules/workspace-members/workspace-members.service.js';
import { WorkspaceMembersModule } from './modules/workspace-members/workspace-members.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    UsersModule,
    AuthModule,
    WorkspacesModule,
    WorkspaceMembersModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
