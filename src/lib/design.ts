export const colors = {
  bg: "#0A0A0F",
  surface: "#111118",
  border: "#1E1E2E",
  accentFrom: "#7C3AED",
  accentTo: "#A78BFA",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  green: "#10B981",
} as const;

export const categoryColors: Record<string, string> = {
  "AI Agents": "#7C3AED",
  "LLM Tools": "#2563EB",
  "Voice AI": "#DB2777",
  "Image AI": "#EA580C",
  "Developer Tools": "#059669",
  Productivity: "#D97706",
  Writing: "#4338CA",
  "No-Code": "#0891B2",
  Sales: "#DC2626",
  Infrastructure: "#0369A1",
};

export const categories = Object.keys(categoryColors);
