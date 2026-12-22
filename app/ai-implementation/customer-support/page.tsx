import OfferPage from "@/components/OfferPage";
import { AI_PAGES, meta } from "@/lib/site";

const o = AI_PAGES.find(x => x.slug === "ai-implementation/customer-support")!;
export const metadata = meta("/ai-implementation/customer-support", o.title, o.description);
export default function Page() { return <OfferPage slug="ai-implementation/customer-support" />; }
