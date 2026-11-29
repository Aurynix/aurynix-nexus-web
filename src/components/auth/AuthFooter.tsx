"use client";

import { useAuthLanguage } from "@/lib/i18n/auth-language";

/** Footer for the sign-in pages, linking back to the main Aurynix site. */
export function AuthFooter() {
  const { t } = useAuthLanguage();

  return (
    <p className="mt-5.5 text-center text-xs text-muted-foreground/70">
      {t.footer}{" "}
      <a
        href="https://aurynix.dev"
        className="font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        aurynix.dev
      </a>
    </p>
  );
}
