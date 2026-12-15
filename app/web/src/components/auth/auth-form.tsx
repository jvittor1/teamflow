"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
  useForm,
} from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const emailSchema = z.email("Please enter a valid email address.");
const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .max(32, "Password must be at most 32 characters.");

const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

const registerSchema = z.object({
  name: z.string().min(1, "Please enter your name."),
  email: emailSchema,
  password: passwordSchema,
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
};

function AuthField<T extends FieldValues>({
  control,
  name,
  id,
  label,
  placeholder,
  type = "text",
  autoComplete,
}: AuthFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          <Input
            {...field}
            id={id}
            type={type}
            className="rounded-sm py-4"
            aria-invalid={fieldState.invalid}
            placeholder={placeholder}
            autoComplete={autoComplete}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}

function LoginForm() {
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(data: LoginValues) {
    console.log(data);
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
        />
        <Button size="lg" type="submit" className="p-5 text-sm">
          Entrar
        </Button>
      </FieldGroup>
    </form>
  );
}

function RegisterForm() {
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  function onSubmit(data: RegisterValues) {
    console.log(data);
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
        />
        <Button size="lg" type="submit" className="p-5 text-sm">
          Criar conta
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
