function asNumber(field) {
  if (!field || field.value === null || field.value === undefined) return null;
  const n = Number(field.value);
  return Number.isFinite(n) ? n : null;
}

function inList(field, allowed) {
  if (!field || field.value === null || field.value === undefined) return false;
  return allowed.includes(String(field.value));
}

function addressMatches(record, allowedStates, allowedMetros) {
  const raw = String(record.property?.address?.value ?? "").toLowerCase();
  if (!raw) return false;
  const stateMatch = allowedStates.some((s) => raw.includes(String(s).toLowerCase()));
  const metroMatch = allowedMetros.some((m) => raw.includes(String(m).toLowerCase()));
  return stateMatch || metroMatch;
}

export function scoreDeal(record, buybox) {
  const checks = [];
  const weights = buybox.weights;

  const ltv = asNumber(record.financials.ltv);
  const ltc = asNumber(record.financials.ltc);
  const arltv = asNumber(record.financials.arltv);
  const assignment = asNumber(record.deal_mechanics.assignment_fee) ?? 0;

  checks.push({
    criterion: "ltv",
    passed: ltv !== null && ltv <= buybox.constraints.max_ltv,
    weight: weights.ltv
  });
  checks.push({
    criterion: "ltc",
    passed: ltc !== null && ltc <= buybox.constraints.max_ltc,
    weight: weights.ltc
  });
  checks.push({
    criterion: "arltv",
    passed: arltv !== null && arltv <= buybox.constraints.max_arltv,
    weight: weights.arltv
  });

  checks.push({
    criterion: "geography",
    passed: addressMatches(record, buybox.constraints.allowed_states, buybox.constraints.allowed_metros),
    weight: weights.geography
  });

  checks.push({
    criterion: "property_type",
    passed: inList(record.property.type, buybox.constraints.allowed_property_types),
    weight: weights.property_type
  });

  checks.push({
    criterion: "spread",
    passed: assignment >= buybox.constraints.min_spread_amount,
    weight: weights.spread
  });

  const sponsor = record.counterparty?.sender_identity;
  const sponsorOk = !buybox.constraints.require_verified_sponsor || Boolean(sponsor?.value);
  checks.push({ criterion: "sponsor", passed: sponsorOk, weight: weights.sponsor });

  const totalWeight = checks.reduce((s, c) => s + c.weight, 0);
  const scoreWeight = checks.filter((c) => c.passed).reduce((s, c) => s + c.weight, 0);
  const score = Math.round((scoreWeight / totalWeight) * 100);

  const failed = checks.filter((c) => !c.passed).map((c) => c.criterion);
  const rationale = failed.length === 0 ? "Meets configured buy box." : `Fails: ${failed.join(", ")}.`;

  return {
    score,
    checks,
    pass: score >= buybox.pass_threshold,
    rationale
  };
}
