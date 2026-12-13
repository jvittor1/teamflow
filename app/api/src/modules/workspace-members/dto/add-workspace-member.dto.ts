export type AddWorkspaceMemberDto = {
  userId: string;
  role: 'OWNER' | 'ADMIN' | 'MEMBER';
};
