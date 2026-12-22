"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
  useForm,
} from "react-hook-form";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import * as z from "zod";
import { loginRequestSchema } from "@teamflow/contracts/auth";
import { registerRequestSchema } from "@teamflow/contracts/register";

import { loginAction, registerAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const passwordSchema = z
  .string()
  .min(4, "Password must be at least 4' characters.")
  .max(32, "Password must be at most 32 characters.");

const loginSchema = loginRequestSchema;

const registerSchema = registerRequestSchema
  .extend({
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirme sua senha."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem.",
    path: ["confirmPassword"],
  });

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;
type AuthVariant = "login" | "register";

type AuthFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  id: string;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "password";
  autoComplete: string;
  toggleVisibility?: boolean;
  visibilityLabel?: string;
};

function AuthField<T extends FieldValues>({
  control,
  name,
  id,
  label,
  placeholder,
  type = "text",
  autoComplete,
  toggleVisibility = false,
  visibilityLabel = "senha",
}: AuthFieldProps<T>) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          <div className={toggleVisibility ? "relative" : undefined}>
            <Input
              {...field}
              id={id}
              type={toggleVisibility && isPasswordVisible ? "text" : type}
              className={
                toggleVisibility ? "rounded-sm py-4 pr-10" : "rounded-sm py-4"
              }
              aria-invalid={fieldState.invalid}
              placeholder={placeholder}
              autoComplete={autoComplete}
            />
            {toggleVisibility && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="absolute top-1/2 right-1 -translate-y-1/2 active:-translate-y-1/2!"
                aria-label={`${isPasswordVisible ? "Ocultar" : "Mostrar"} ${visibilityLabel}`}
                aria-pressed={isPasswordVisible}
                onClick={() => setIsPasswordVisible((visible) => !visible)}
              >
                {isPasswordVisible ? <Eye /> : <EyeOff />}
              </Button>
            )}
          </div>
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}

function LoginForm() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LoginValues) {
    setErrorMessage(null);
    const result = await loginAction(data);
    if (result?.error) setErrorMessage(result.error);
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <AuthField
          control={form.control}
          name="email"
          id="login-email"
          label="Email"
          type="email"
          placeholder="Insira seu email"
          autoComplete="email"
        />
        <AuthField
          control={form.control}
          name="password"
          id="login-password"
          label="Senha"
          type="password"
          placeholder="Insira sua senha"
          autoComplete="current-password"
          toggleVisibility
        />
        {errorMessage && <FieldError>{errorMessage}</FieldError>}
        <Button
          size="lg"
          type="submit"
          className="p-5 text-sm"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "Entrando..." : "Entrar"}
        </Button>
      </FieldGroup>
    </form>
  );
}

function RegisterForm() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: RegisterValues) {
    setErrorMessage(null);
    const result = await registerAction(data);
    if (result?.error) setErrorMessage(result.error);
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <AuthField
          control={form.control}
          name="name"
          id="register-name"
          label="Nome"
          placeholder="Insira seu nome"
          autoComplete="name"
        />
        <AuthField
          control={form.control}
          name="email"
          id="register-email"
          label="Email"
          type="email"
          placeholder="Insira seu email"
          autoComplete="email"
        />
        <AuthField
          control={form.control}
          name="password"
          id="register-password"
          label="Senha"
          type="password"
          placeholder="Insira sua senha"
          autoComplete="new-password"
          toggleVisibility
        />
        <AuthField
          control={form.control}
          name="confirmPassword"
          id="register-confirm-password"
          label="Confirmar senha"
          type="password"
          placeholder="Confirme sua senha"
          autoComplete="new-password"
          toggleVisibility
          visibilityLabel="confirmação de senha"
        />
        {errorMessage && <FieldError>{errorMessage}</FieldError>}
        <Button
          size="lg"
          type="submit"
          className="p-5 text-sm"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "Criando..." : "Criar conta"}
        </Button>
      </FieldGroup>
    </form>
  );
}

type AuthFormProps = {
  variant: AuthVariant;
};

export function AuthForm({ variant }: AuthFormProps) {
  return variant === "login" ? <LoginForm /> : <RegisterForm />;
}
