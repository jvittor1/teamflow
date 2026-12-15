"use client";

import { usePathname } from "next/navigation";
import path from "path";
import { Suspense } from "react";

export function CurrentPageTitle() {
  return (
    <Suspense fallback={<span className="w-16" aria-hidden="true" />}>
      <CurrentPageTitleContent />
    </Suspense>
  );
}

function CurrentPageTitleContent() {
  const pathname = usePathname().split("/");

  if (pathname.length > 2) {
    const [section, slug] = pathname.filter(Boolean);
    return (
      <span className="text-tf-fg text-sm font-semibold">
        <span className="text-tf-fg-muted capitalize">{section}</span>{" "}
        {slug ? ` / # ${slug}` : ""}
      </span>
    );
  }

  const pageSlug = pathname[1] ?? "";
  const pageTitle = pageSlug
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return <span className="text-tf-fg text-sm font-semibold">{pageTitle}</span>;
}
