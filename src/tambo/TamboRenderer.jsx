import { registry } from "./registry";

export default function TamboRenderer({ name, props }) {
  const Component = registry[name];

  if (!Component) return null;

  return <Component {...props} />;
}
