import SiteShell from "@/components/site/SiteShell";
import DigitalId from "@/components/site/DigitalId";
export const metadata = {
  title: "Digital ID",
  description: "View official CompSciety officer IDs at Bulacan State University.",
};

export default function IdPage() {
  return (
    <SiteShell>
      <DigitalId />
    </SiteShell>
  );
}
