export type AddWorkspaceMemberDto = {
  userId: string;
  role: 'OWNER' | 'ADMIN' | 'MEMBER';
  actorId: string; // ID of the user performing the action
};
