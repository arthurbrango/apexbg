export type AnalyticsEventName =
  | "primary_cta_click"
  | "business_model_interest"
  | "investment_tier_selection"
  | "application_started"
  | "application_step_completed"
  | "application_submitted"
  | "call_booking_click";

export type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(event: AnalyticsEventName, payload: AnalyticsPayload = {}) {
  if (typeof window === "undefined") return;

  const eventData = { event, ...payload };
  window.dataLayer?.push(eventData);
  window.dispatchEvent(new CustomEvent("backgroundstartup:analytics", { detail: eventData }));
}
