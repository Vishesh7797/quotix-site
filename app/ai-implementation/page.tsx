import OfferPage from "@/components/OfferPage";
import { meta, OFFERS } from "@/lib/site";

const o = OFFERS.find(x => x.slug === "ai-implementation")!;
export const metadata = meta("/ai-implementation", o.title, o.description);
export default function Page() { return <OfferPage slug="ai-implementation" />; }
