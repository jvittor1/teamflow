type LogoProps = {
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: {
    mark: "h-6 w-6 text-sm",
    name: "text-base",
  },
  md: {
    mark: "h-8 w-8 text-base",
    name: "text-lg",
  },
  lg: {
    mark: "h-10 w-10 text-lg",
    name: "text-xl",
  },
};

export function Logo({ size = "md" }: LogoProps) {
  const sizeClasses = sizes[size];

  return (
    <div className="flex items-center gap-2">
      <span
        className={`text-tf-brand-on bg-tf-brand flex ${sizeClasses.mark} items-center justify-center rounded-md`}
      >
        T
      </span>
      <h3 className={`text-tf-fg font-semibold ${sizeClasses.name}`}>
        TeamFlow
      </h3>
    </div>
  );
}
