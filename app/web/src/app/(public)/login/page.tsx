import { AuthCard } from "@/components/auth/auth-card";
import { AuthForm } from "@/components/auth/auth-form";

export default function Login() {
  return (
    <AuthCard
      title="Entrar no Workspace"
      description="Conversas e tarefas da sua equipe no mesmo lugar."
      footerText="Ainda não tem conta?"
      footerLinkHref="/register"
      footerLinkLabel="Criar conta"
    >
      <AuthForm variant="login" />
    </AuthCard>
  );
}
