export type AnalyticsEventName =
  | "phone_click"
  | "line_click"
  | "map_click"
  | "contact_click"
  | "social_click";

export type AnalyticsEventParams = {
  cta_location: string;
  cta_label: string;
  link_url?: string;
};

export function trackEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsEventParams,
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", eventName, {
    ...params,
    transport_type: "beacon",
  });
}
