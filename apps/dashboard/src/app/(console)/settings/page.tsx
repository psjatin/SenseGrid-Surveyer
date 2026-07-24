import { getSettingsData } from "../../../features/settings/data.js";
import { SettingsView } from "../../../features/settings/settings-view.js";

/** Authenticated, request-dependent — render dynamically, never prerender. */
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const data = await getSettingsData();
  return <SettingsView data={data} />;
}
