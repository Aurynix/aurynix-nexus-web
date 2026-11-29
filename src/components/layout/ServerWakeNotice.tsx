"use client";

import { usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useServerStarting } from "@/lib/server-wake";
import { useAuthLanguage } from "@/lib/i18n/auth-language";
import { AUTH_MESSAGES } from "@/lib/i18n/auth-messages";

const TRANSLATED_PATHS = ["/login", "/register", "/auth"];

/** Tells the visitor the free-tier server is booting, not broken. */
export function ServerWakeNotice() {
  const starting = useServerStarting();
  const pathname = usePathname();
  const { language, dir } = useAuthLanguage();

  if (!starting) return null;

  // Only the sign-in pages are translated; the app itself is English.
  const translated = TRANSLATED_PATHS.some((p) => pathname.startsWith(p));
  const t = AUTH_MESSAGES[translated ? language : "en"];

  return (
    <div
      role="status"
      aria-live="polite"
      dir={translated ? dir : "ltr"}
      lang={translated ? language : "en"}
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md animate-aury-fade items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground shadow-lg"
    >
      <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-brand-text" aria-hidden="true" />
      <div className="text-[13px] leading-relaxed">
        <p className="font-semibold">{t.serverWakingTitle}</p>
        <p className="text-muted-foreground">{t.serverWakingDetail}</p>
      </div>
    </div>
  );
}
