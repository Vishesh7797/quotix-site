import OfferPage from "@/components/OfferPage";
import { meta, OFFERS } from "@/lib/site";

const o = OFFERS.find(x => x.slug === "online-clinic")!;
export const metadata = meta("/online-clinic", o.title, o.description);
export default function Page() { return <OfferPage slug="online-clinic" />; }
