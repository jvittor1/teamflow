import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { workspaces } from '../../database/schema/workspaces.schema.js';
import { and, eq } from 'drizzle-orm';
import { CreateWorkspaceDto } from './dto/create-workspace.dto.js';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto.js';
import { workspaceMembers } from '../../database/schema/index.js';

@Injectable()
export class WorkspacesService {
  constructor(private readonly database: DatabaseService) {}

  async findAll(userId: string) {
    // only return workspaces that the user is a member of
    return this.database.db
      .select({
        id: workspaces.id,
        name: workspaces.name,
        slug: workspaces.slug,
        createdAt: workspaces.createdAt,
        updatedAt: workspaces.updatedAt,
      })
      .from(workspaces)
      .innerJoin(
        workspaceMembers,
        eq(workspaces.id, workspaceMembers.workspaceId),
      )
      .where(eq(workspaceMembers.userId, userId));
  }

  async findById(id: string, userId: string) {
    // if user does not belong to workspace, throw error
    if (!(await this.checkIfUserBelongsToWorkspace(id, userId))) {
      throw new ForbiddenException(
        'User does not have permission to view this workspace',
      );
    }

    const [workspace] = await this.database.db
      .select()
      .from(workspaces)
      .where(eq(workspaces.id, id))
      .limit(1);

    return workspace;
  }

  async createWorkspace(userId: string, data: CreateWorkspaceDto) {
    return this.database.db.transaction(async (tx) => {
      const [workspace] = await tx.insert(workspaces).values(data).returning();

      await tx.insert(workspaceMembers).values({
        userId,
        workspaceId: workspace.id,
        role: 'OWNER',
      });

      return workspace;
    });
  }

  async updateWorkspace(id: string, data: UpdateWorkspaceDto, userId: string) {
    // only OWNER or ADMIN can update workspace
    if (!(await this.checkIfUserIsOwnerOrAdmin(id, userId))) {
      throw new ForbiddenException(
        'User does not have permission to update this workspace',
      );
    }

    const [workspace] = await this.database.db
      .update(workspaces)
      .set(data)
      .where(eq(workspaces.id, id))
      .returning();

    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    return workspace;
  }

  async deleteWorkspace(id: string, userId: string) {
    // only OWNER can delete workspace
    if (!(await this.checkIfUserIsOwner(id, userId))) {
      throw new ForbiddenException(
        'User does not have permission to delete this workspace',
      );
    }
    const [workspace] = await this.database.db
      .delete(workspaces)
      .where(eq(workspaces.id, id))
      .returning();

    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    return workspace;
  }

  private async checkIfUserBelongsToWorkspace(
    workspaceId: string,
    userId: string,
  ) {
    const [membership] = await this.database.db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, userId),
        ),
      )
      .limit(1);

    return !!membership;
  }

  private async checkIfUserIsOwnerOrAdmin(workspaceId: string, userId: string) {
    const [membership] = await this.database.db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, userId),
        ),
      )
      .limit(1);

    if (!membership) {
      throw new NotFoundException('User not found in this workspace');
    }

    return membership.role === 'OWNER' || membership.role === 'ADMIN';
  }

  private async checkIfUserIsOwner(workspaceId: string, userId: string) {
    const [membership] = await this.database.db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, userId),
        ),
      )
      .limit(1);

    if (!membership) {
      throw new NotFoundException('User not found in this workspace');
    }

    return membership.role === 'OWNER';
  }
}
