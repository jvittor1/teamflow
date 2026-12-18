export type Role = "Owner" | "Admin" | "Member";
export type MemberStatus = "ativo" | "pendente";

export type Member = {
  id: string;
  name: string; // vazio para convites pendentes
  email: string;
  role: Role;
  status: MemberStatus;
};

export const workspaceName = "Acme Tecnologia";

export const initialMembers: Member[] = [
  {
    id: "camila",
    name: "Camila Duarte",
    email: "camila@acme.com.br",
    role: "Owner",
    status: "ativo",
  },
  {
    id: "rafael",
    name: "Rafael Lima",
    email: "rafael@acme.com.br",
    role: "Admin",
    status: "ativo",
  },
  {
    id: "julia",
    name: "Júlia Nogueira",
    email: "julia@acme.com.br",
    role: "Member",
    status: "ativo",
  },
  {
    id: "bruno",
    name: "Bruno Teixeira",
    email: "bruno@acme.com.br",
    role: "Member",
    status: "ativo",
  },
  {
    id: "larissa",
    name: "Larissa Mota",
    email: "larissa@acme.com.br",
    role: "Member",
    status: "ativo",
  },
  {
    id: "thiago",
    name: "",
    email: "thiago@acme.com.br",
    role: "Member",
    status: "pendente",
  },
];
