import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { workspaces } from '../../database/schema/workspaces.schema.js';
import { eq } from 'drizzle-orm';
import { CreateWorkspaceDto } from './dto/create-workspace.dto.js';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto.js';
import { workspaceMembers } from '../../database/schema/index.js';

@Injectable()
export class WorkspacesService {
  constructor(private readonly database: DatabaseService) {}

  async findAll() {
    return this.database.db.select().from(workspaces);
  }

  async findById(id: string) {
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

  async updateWorkspace(id: string, data: UpdateWorkspaceDto) {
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

  async deleteWorkspace(id: string) {
    const [workspace] = await this.database.db
      .delete(workspaces)
      .where(eq(workspaces.id, id))
      .returning();

    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    return workspace;
  }
}
