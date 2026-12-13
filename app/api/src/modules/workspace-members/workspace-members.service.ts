import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { workspaceMembers } from '../../database/schema/workspace-members.schema.js';
import { and, eq } from 'drizzle-orm';
import { WorkspacesService } from '../workspaces/workspaces.service.js';
import { UsersService } from '../users/users.service.js';
import { AddWorkspaceMemberDto } from './dto/add-workspace-member.dto.js';
import { UpdateWorkspaceMemberDto } from './dto/update-workspace-member.dto.js';

@Injectable()
export class WorkspaceMembersService {
  constructor(
    private readonly database: DatabaseService,
    private readonly usersService: UsersService,
    private readonly workspacesService: WorkspacesService,
  ) {}

  async findAllMembers(workspaceId: string, actorId: string) {
    const workspace = await this.workspacesService.findById(
      workspaceId,
      actorId,
    );
    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    const actor = await this.database.db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, actorId),
        ),
      )
      .limit(1);

    if (!actor || actor.length === 0) {
      throw new ForbiddenException(
        'User does not have permission to view members of this workspace',
      );
    }

    return this.database.db
      .select()
      .from(workspaceMembers)
      .where(eq(workspaceMembers.workspaceId, workspaceId));
  }

  async addMember(
    workspaceId: string,
    data: AddWorkspaceMemberDto,
    actorId: string,
  ) {
    // Check if the actor has permission to add a member
    await this.checkPermission(workspaceId, actorId);

    const { userId, role } = data;
    const workspace = await this.workspacesService.findById(
      workspaceId,
      actorId,
    );
    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (role === 'OWNER') {
      throw new ForbiddenException('Cannot add a member with OWNER role');
    }

    return this.database.db
      .insert(workspaceMembers)
      .values({
        workspaceId,
        userId,
        role,
      })
      .returning();
  }

  async removeMember(workspaceId: string, userId: string, actorId: string) {
    // Check if the actor has permission to remove a member
    await this.checkPermission(workspaceId, actorId);

    const workspace = await this.workspacesService.findById(
      workspaceId,
      actorId,
    );
    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Check if its possible to remove the member
    await this.checkActionAvailability(workspaceId, actorId, userId);

    const [deletedMember] = await this.database.db
      .delete(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, userId),
        ),
      )
      .returning();

    if (!deletedMember) {
      throw new NotFoundException('Member not found in this workspace');
    }

    return deletedMember;
  }

  async updateMemberRole(
    workspaceId: string,
    userId: string,
    data: UpdateWorkspaceMemberDto,
    actorId: string,
  ) {
    // Check if the actor has permission to update a member's role
    await this.checkPermission(workspaceId, actorId);

    const { role } = data;

    const workspace = await this.workspacesService.findById(
      workspaceId,
      actorId,
    );
    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Check if its possible to update the member's role
    await this.checkActionAvailability(workspaceId, actorId, userId);

    const [updatedMember] = await this.database.db
      .update(workspaceMembers)
      .set({ role })
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, userId),
        ),
      )
      .returning();

    if (!updatedMember) {
      throw new NotFoundException('Member not found in this workspace');
    }

    return updatedMember;
  }

  private async checkPermission(workspaceId: string, actorId: string) {
    const actor = await this.database.db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, actorId),
        ),
      )
      .limit(1);

    if (!actor || actor.length === 0) {
      throw new NotFoundException('User not found in this workspace');
    }

    if (actor[0].role !== 'OWNER' && actor[0].role !== 'ADMIN') {
      throw new ForbiddenException(
        'User does not have permission to perform this action',
      );
    }
    return true;
  }

  private async checkActionAvailability(
    workspaceId: string,
    actorId: string,
    userId: string,
  ) {
    // a user that is ADMIN cannot remove ou update the role of an OWNER or another ADMIN
    // an OWNER can remove or update the role of any user besides themselves or another OWNER
    const actor = await this.database.db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, actorId),
        ),
      )
      .limit(1);

    const targetUser = await this.database.db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, userId),
        ),
      )
      .limit(1);

    if (!actor || actor.length === 0) {
      throw new NotFoundException('Actor not found in this workspace');
    }

    if (!targetUser || targetUser.length === 0) {
      throw new NotFoundException('Target user not found in this workspace');
    }

    if (
      (actor[0].role === 'ADMIN' && targetUser[0].role === 'OWNER') ||
      (actor[0].role === 'ADMIN' && targetUser[0].role === 'ADMIN')
    ) {
      throw new ForbiddenException(
        'Actor does not have permission to perform this action on the target user',
      );
    }

    if (targetUser[0].role === 'OWNER') {
      throw new ForbiddenException(
        'Cannot modify another OWNER through this operation',
      );
    }

    if (actor[0].role === 'OWNER' && actorId === userId) {
      throw new ForbiddenException(
        'Owner cannot perform this action on themselves',
      );
    }

    return true;
  }
}
