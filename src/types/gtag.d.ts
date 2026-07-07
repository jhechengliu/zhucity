type GtagCommand = "event" | "config" | "js";

type GtagParams = Record<string, string | number | boolean | Date | undefined>;

interface Window {
  gtag?: (
    command: GtagCommand,
    target: string | Date,
    params?: GtagParams,
  ) => void;
}
