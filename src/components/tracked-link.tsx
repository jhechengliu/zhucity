"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { AnalyticsEventName } from "@/lib/analytics";
import { trackEvent } from "@/lib/analytics";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  eventName: AnalyticsEventName;
  ctaLocation: string;
  ctaLabel: string;
  href: string;
  children: ReactNode;
};

export function TrackedLink({
  eventName,
  ctaLocation,
  ctaLabel,
  href,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        trackEvent(eventName, {
          cta_location: ctaLocation,
          cta_label: ctaLabel,
          link_url: href,
        });
        onClick?.(event);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
