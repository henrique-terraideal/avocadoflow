// Converte os detalhes de uma etiqueta criada a partir de uma RA (createLabelsFromRAs)
// no formato de valor usado pelo campo seletor de RA (RASelectorField).
export function raSelectorValueFromDetails(detailsJson, fallbackOrchard = "") {
  let d = null;
  try {
    d = detailsJson ? JSON.parse(detailsJson) : null;
  } catch {
    return null;
  }
  if (!d?.ra_id) return null;

  return {
    ra_id: d.ra_id,
    code: d.ra_code || d.code || "",
    type: d.type || "",
    orchard: d.orchard_code || fallbackOrchard || "",
    climate_conditions: d.climate_conditions || "",
    machine_config: d.machine_config || "",
    implement_config: d.implement_config || "",
    implement_name: d.implement_name || "",
    tank_capacity_liters: d.tank_capacity_liters ?? null,
    liters_per_ha: d.liters_per_ha || 1000,
    products: (d.products || []).map((p) => ({
      product_name: p.product_name || "",
      active_ingredient: p.active_ingredient || "",
      target: p.target || "",
      application_mode: p.application_mode || "",
      dose: p.dose ?? null,
      total_quantity: p.total_quantity ?? null,
      qty_per_tank: p.qty_per_tank ?? null,
      unit: p.unit || "",
      obs: p.obs || "",
    })),
  };
}