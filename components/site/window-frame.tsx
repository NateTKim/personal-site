import { cn } from "@/lib/utils";

type Size = "lg" | "sm";

/** The three title-bar dots. Their colors come from the direction (--dot-1..3). */
export function WindowDots({ size = "lg", className }: { size?: Size; className?: string }) {
  const dot = cn(
    "rounded-full shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.08)]",
    size === "sm" ? "size-2" : "size-2.5",
  );
  return (
    <span aria-hidden className={cn("flex shrink-0", size === "sm" ? "gap-1.5" : "gap-2", className)}>
      <span className={cn(dot, "bg-(--dot-1)")} />
      <span className={cn(dot, "bg-(--dot-2)")} />
      <span className={cn(dot, "bg-(--dot-3)")} />
    </span>
  );
}

/** Reserve the browser bar for live examples with a URL. */
export function WindowFrame({
  title,
  size = "lg",
  className,
  bodyClassName,
  children,
}: {
  title?: string;
  size?: Size;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  const sm = size === "sm";
  return (
    <div
      className={cn(
        "overflow-clip border border-frame-border",
        sm ? "rounded-(--frame-radius-sm) bg-frame" : "rounded-(--frame-radius) bg-frame",
        className,
      )}
    >
      {title && (
        <div
          className={cn(
            "relative flex items-center border-b border-frame-divider bg-frame-bar",
            sm ? "h-7 px-2.5" : "h-9 px-3.5",
          )}
        >
          <WindowDots size={size} />
          <p className="pointer-events-none absolute inset-x-16 truncate text-center label-text text-subtle-foreground">
            {title}
          </p>
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
