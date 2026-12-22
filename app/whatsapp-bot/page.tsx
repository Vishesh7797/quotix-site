import OfferPage from "@/components/OfferPage";
import { meta, OFFERS } from "@/lib/site";

const o = OFFERS.find(x => x.slug === "whatsapp-bot")!;
export const metadata = meta("/whatsapp-bot", o.title, o.description);
export default function Page() { return <OfferPage slug="whatsapp-bot" />; }
