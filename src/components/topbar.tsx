import { ThemeToggle } from "./theme-toggle";
import { LogoutButton } from "./logout-button";

export function Topbar({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="sticky top-0 z-20 flex shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 py-4 sm:px-6">
      <div className="min-w-0">
        <h1 className="truncate text-lg font-bold text-foreground">{title}</h1>
        {description && (
          <p className="hidden truncate text-sm text-muted sm:block">
            {description}
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <ThemeToggle />
        <LogoutButton />
      </div>
    </header>
  );
}
