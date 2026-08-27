import { AdSlider } from "./AdSlider";
import { getActiveAds } from "@/app/lib/db";
import { SLOTS, houseAds } from "@/app/lib/ads";

// Composant serveur : récupère les campagnes actives d'un emplacement,
// complète avec des publicités « maison », et rend le carrousel.
export async function AdSlot({ slot = "leaderboard", className = "" }) {
  const conf = SLOTS[slot];
  if (!conf) return null;

  const active = await getActiveAds(slot);
  const paid = active.map((c) => ({
    id: c.id,
    house: false,
    advertiser: c.advertiser_company || c.advertiser_name,
    title: c.advertiser_company || c.advertiser_name || "Annonceur",
    imageUrl: c.creative_url || null,
    href: c.click_url || "/regie",
  }));

  const slides = paid.length > 0 ? paid : houseAds(slot).slice(0, 3);

  return (
    <div className={className}>
      <AdSlider slides={slides} slot={slot} ratio={conf.ratio} />
    </div>
  );
}
