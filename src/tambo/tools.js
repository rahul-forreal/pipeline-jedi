export function decideComponent(message) {
  message = message.toLowerCase();

  if (message.includes("failing") || message.includes("build"))
    return "buildHistory";

  if (message.includes("log"))
    return "logs";

  if (message.includes("metrics") || message.includes("health"))
    return "metrics";

  if (message.includes("deploy"))
    return "deploy";

  return "pipelineStatus";
}

export function generateAIResponse(componentKey) {
  switch (componentKey) {
    case "buildHistory":
      return "Here are the recent builds. I found some failures.";

    case "logs":
      return "Displaying logs for the failing build.";

    case "metrics":
      return "Here is the pipeline health metrics.";

    case "deploy":
      return "Ready to deploy the latest stable version.";

    default:
      return "Showing overall pipeline status.";
  }
}
