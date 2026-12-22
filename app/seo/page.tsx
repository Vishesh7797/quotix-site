import OfferPage from "@/components/OfferPage";
import { meta, OFFERS } from "@/lib/site";

const o = OFFERS.find(x => x.slug === "seo")!;
export const metadata = meta("/seo", o.title, o.description);
export default function Page() { return <OfferPage slug="seo" />; }
