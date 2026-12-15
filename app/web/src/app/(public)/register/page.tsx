import { AuthCard } from "@/components/auth/auth-card";
import { AuthForm } from "@/components/auth/auth-form";

export default function Register() {
  return (
    <AuthCard
      title="Criar sua conta"
      description="Comece a organizar as conversas e tarefas da sua equipe."
      footerText="Já tem uma conta?"
      footerLinkHref="/login"
      footerLinkLabel="Entrar"
    >
      <AuthForm variant="register" />
    </AuthCard>
  );
}
