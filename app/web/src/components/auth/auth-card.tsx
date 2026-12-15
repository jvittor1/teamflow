import type { ReactNode } from "react";
import Link from "next/link";

import { Logo } from "@/components/logo";

type AuthCardProps = {
  title: string;
  description: string;
  footerText: string;
  footerLinkHref: string;
  footerLinkLabel: string;
  logoSize?: "sm" | "md" | "lg";
  children: ReactNode;
};

export function AuthCard({
  title,
  description,
  footerText,
  footerLinkHref,
  footerLinkLabel,
  logoSize,
  children,
}: AuthCardProps) {
  return (
    <main className="bg-tf-app flex min-h-screen w-full items-center justify-center">
      <section className="bg-tf-surface border-tf-line flex w-full flex-col gap-6 rounded-md border p-8 sm:max-w-md">
        <Logo size={logoSize} />

        <div className="flex flex-col gap-2">
          <h2 className="text-tf-fg text-xl font-bold">{title}</h2>
          <p className="text-tf-fg-muted text-sm">{description}</p>
        </div>

        {children}

        <span className="text-tf-fg-muted flex items-center gap-1 text-xs">
          {footerText}{" "}
          <Link
            href={footerLinkHref}
            className="text-tf-brand cursor-pointer underline"
          >
            {footerLinkLabel}
          </Link>
        </span>
      </section>
    </main>
  );
}
