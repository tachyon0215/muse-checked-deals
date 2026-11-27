// The honest "is it really a deal?" signal. It is computed only from the two
// prices on the card, so the verdict can never disagree with the numbers shown.
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saving = (d) => Math.round((d.was - d.price) * 100) / 100;

// Score 0-100: the percentage off scaled to the range Black Friday deals
// actually land in, plus weight for real money saved (saturating at $300), so
// a huge percentage on a tiny item cannot outrank a serious saving.
export function dealScore(d) {
  const pct = percentOff(d);
  const money = Math.min(saving(d), 300) / 300; // $300+ saving saturates
  return Math.min(100, Math.round(pct * 1.1 + money * 35));
}

export function verdict(d) {
  const pct = percentOff(d);
  const saved = saving(d);
  if (pct >= 40 && saved >= 40) return { key: "real", label: "Real deal", hint: "Deep cut and serious money off — among the strongest prices of the season." };
  if (pct >= 30) return { key: "good", label: "Good price", hint: "A genuine seasonal discount worth taking if you wanted the item anyway." };
  if (pct >= 18) return { key: "ok", label: "Routine sale", hint: "A normal promotional markdown — fine to buy, no need to rush." };
  return { key: "weak", label: "Barely a deal", hint: "Small markdown dressed as a sale; it will likely be this price again soon." };
}
