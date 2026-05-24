type ButtonProps = {
  variant?: "primary" | "ghost";
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export function Button({
  variant = "primary",
  children,
  href,
  onClick,
  className = "",
  type = "button",
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-200 rounded-sm";
  const styles = {
    primary: "bg-blue text-white hover:bg-blue-dark",
    ghost: "border border-navy text-navy hover:bg-navy hover:text-white",
  };
  const cls = `${base} ${styles[variant]} ${className}`;

  if (href)
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  return (
    <button onClick={onClick} className={cls} type={type} disabled={disabled}>
      {children}
    </button>
  );
}

