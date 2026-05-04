import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const appButtonVariants = cva(
  "w-full cursor-pointer rounded-[10px] text-[15px] font-medium transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary:
          "border border-border bg-transparent text-foreground hover:bg-muted",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        ghost: "bg-transparent text-foreground hover:bg-muted",
      },
      size: {
        default: "h-12 px-5",
        sm: "h-9 px-4 text-sm",
        lg: "h-14 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

type AppButtonVariants = VariantProps<typeof appButtonVariants>;

interface AppButtonProps
  extends
    Omit<React.ComponentProps<typeof Button>, "variant" | "size">,
    AppButtonVariants {}

export function AppButton({
  variant,
  size,
  className,
  ...props
}: AppButtonProps) {
  return (
    <Button
      className={cn(appButtonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { appButtonVariants, type AppButtonProps, type AppButtonVariants };
