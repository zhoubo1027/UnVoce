import { SiteHeader } from "@/components/SiteHeader";
import { readSessionAccount } from "@/lib/auth";

export async function HeaderFrame() {
  const user = await readSessionAccount();
  return <SiteHeader user={user} />;
}
