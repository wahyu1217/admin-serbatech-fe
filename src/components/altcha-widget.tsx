"use client";

import { useEffect, useRef } from "react";

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "altcha-widget": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        challengeurl?: string;
        hidefooter?: boolean;
        hidelogo?: boolean;
      };
    }
  }
}

interface AltchaStateChangeDetail {
  state: "unverified" | "verifying" | "verified" | "error" | "expired";
  payload?: string;
}

export function AltchaWidget({
  onChange,
}: {
  onChange: (payload: string | null, verified: boolean) => void;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    void import("altcha");
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handler = (event: Event) => {
      const detail = (event as CustomEvent<AltchaStateChangeDetail>).detail;
      onChange(detail?.payload ?? null, detail?.state === "verified");
    };

    el.addEventListener("statechange", handler);
    return () => el.removeEventListener("statechange", handler);
  }, [onChange]);

  return (
    <altcha-widget
      ref={ref}
      challengeurl="/api/altcha-challenge"
      hidelogo
      style={{ ["--altcha-max-width" as string]: "100%" }}
    />
  );
}
