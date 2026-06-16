// Single source of truth for pricing. Imported by both the client (live quote
// display) and the server (authoritative recompute on submit — never trust the
// client total).

export const POST_TYPES = {
  wood: { label: "TX POSTS Wood Post", short: "TX Posts Wood", price: 65 },
  pvc: { label: "Your PVC/Aluminum Post", short: "PVC/Aluminum", price: 65 },
  metal: { label: "Your Metal Frame", short: "Metal Frame", price: 55 },
  custom: { label: "Your Custom Posts", short: "Custom", price: 60 },
};

export const ADDONS = {
  solar: { label: "Solar Light", price: 15 },
  brochure: { label: "Brochure Box", price: 15 },
  lockbox: { label: "Lockbox Install", price: 10 },
};

export const RIDERS = {
  none: { label: "No riders", price: 0, count: 0 },
  one: { label: "1 Rider", price: 10, count: 1 },
  two: { label: "2 Riders", price: 20, count: 2 },
  pack: { label: "Rider 3-Pack (includes 2 free swaps)", price: 25, count: 3 },
};

export const SCHEDULING = {
  standard: { label: "Standard", price: 0, note: "Installed within 3 business days" },
  specific_day: { label: "Specific Day", price: 50, note: "We install on the exact date you choose" },
  next_day: { label: "Next Business Day", price: 50, note: "Fastest option, next available business day" },
};

const EXPEDITE_FEE = 50;

// selections: { service, postType, addons:[keys], riders:key, scheduling }
export function computeQuote(selections = {}) {
  const { service = "install", postType, addons = [], riders = "none", scheduling = "standard" } = selections;

  const isInstall = service === "install";

  const base = isInstall && POST_TYPES[postType] ? POST_TYPES[postType].price : 0;

  const addonsTotal = isInstall
    ? addons.reduce((sum, key) => sum + (ADDONS[key] ? ADDONS[key].price : 0), 0)
    : 0;

  const ridersTotal = isInstall && RIDERS[riders] ? RIDERS[riders].price : 0;

  const rushFeeAmount = scheduling === "next_day" ? EXPEDITE_FEE : 0;
  const specificDayFeeAmount = scheduling === "specific_day" ? EXPEDITE_FEE : 0;
  const expediteFee = rushFeeAmount + specificDayFeeAmount;

  const total = base + addonsTotal + ridersTotal + expediteFee;

  return {
    base,
    addonsTotal,
    ridersTotal,
    rushFeeAmount,
    specificDayFeeAmount,
    expediteFee,
    total,
  };
}

export function money(n) {
  return `$${Number(n || 0).toFixed(0)}`;
}
