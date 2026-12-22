import OfferPage from "@/components/OfferPage";
import { AI_PAGES, meta } from "@/lib/site";

const o = AI_PAGES.find(x => x.slug === "ai-implementation/sales")!;
export const metadata = meta("/ai-implementation/sales", o.title, o.description);
export default function Page() { return <OfferPage slug="ai-implementation/sales" />; }
