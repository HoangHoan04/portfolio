"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isNavItemActive, navItems } from "@/constants/navigation";
import { Z_INDEX } from "@/constants/profile";
import { useTranslation } from "@/contexts/locale-context";
import { cn } from "@/lib/utils";

function BottomNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 border-t border-elevated-border/80 bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
      style={{ zIndex: Z_INDEX.bottomNav }}
    >
      <div className="flex h-16 items-stretch px-1">
        {navItems.map((item) => {
          const isActive = isNavItemActive(item.href, pathname);
          const label = t(item.labelKey);

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 transition-colors duration-200",
                isActive
                  ? "text-primary-accent"
                  : "text-secondary-text active:text-foreground",
              )}
            >
              <item.icon className="size-5.5" strokeWidth={isActive ? 2.5 : 1.75} />
              {isActive && (
                <span className="whitespace-nowrap text-[11px] font-semibold leading-none">
                  {label}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export { BottomNav };
