export const builds = [
  { id: 21, status: "success", branch: "main" },
  { id: 22, status: "failed", branch: "feature/auth" },
  { id: 23, status: "running", branch: "dev" }
];

export const logs = {
  22: "Error: Authentication middleware crashed",
  23: "Build running..."
};

export const metrics = [
  { name: "Mon", success: 4, failed: 1 },
  { name: "Tue", success: 5, failed: 0 },
  { name: "Wed", success: 3, failed: 2 }
];
