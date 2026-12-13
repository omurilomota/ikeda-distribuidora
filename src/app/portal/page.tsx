import { getPortalData } from "@/lib/portal";
import Portal from "@/components/portal";

export const dynamic = "force-dynamic";
export default async function PortalPage() {
  const data = await getPortalData();
  return <Portal initialData={data} />;
}
