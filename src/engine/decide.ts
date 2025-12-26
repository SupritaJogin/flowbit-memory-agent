export type Decision = "AUTO_ACCEPT" | "AUTO_CORRECT" | "FLAG";

export function decideAction(confidence: number): Decision {
  if (confidence > 0.85) return "AUTO_ACCEPT";
  if (confidence > 0.6) return "AUTO_CORRECT";
  return "FLAG";
}
