import { DoorAnimation } from "@/components/DoorAnimation";
import { PageTransition } from "@/components/PageTransition";
import { invitationData } from "@/data/invitation";

export default function HomePage() {
  return (
    <PageTransition showBackground={false}>
      <DoorAnimation content={invitationData} />
    </PageTransition>
  );
}
