export type GtmEventName =
  | "vm_page_view"
  | "ai_workflow_demo_view"
  | "vm_cta_click"
  | "vm_industry_showcase_click"
  | "vm_template_open"
  | "vm_template_cta_click"
  | "vm_article_view"
  | "vm_article_cta_click"
  | "vm_source_code_copy"
  | "free_block_copy_or_install";

type EventValue = string | number | boolean | null | undefined;

type GtmEventParams = Record<string, EventValue>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, EventValue>>;
    gtag?: (command: "event", eventName: string, params?: GtmEventParams) => void;
  }
}

export function pushGtmEvent(event: GtmEventName, params: GtmEventParams = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  const eventPayload = {
    page_path: window.location.pathname,
    page_location: window.location.href,
    ...params,
  };

  window.dataLayer.push({
    event,
    ...eventPayload,
  });

  window.gtag?.("event", event, eventPayload);
}

export function trackCtaClick(cta: string, location: string, destination: string) {
  pushGtmEvent("vm_cta_click", {
    cta,
    location,
    destination,
  });
}
