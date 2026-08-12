export const ASSET_CATEGORIES = [
  "Mobiliario",
  "Herramientas",
  "Vehiculo",
  "Uniforme",
  "Papeleria",
  "Equipo de seguridad",
  "Electrodomestico",
  "Material de oficina",
  "Maquinaria",
  "Consumibles",
  "Otros",
] as const;

export const ASSET_STATUSES = [
  "Activo",
  "Inactivo",
  "Stock",
  "Baja",
  "Reparacion",
] as const;

/** Años por defecto hasta renovación / reemplazo */
export const DEFAULT_RENEWAL_YEARS = 5;

/** Meses entre mantenimientos preventivos */
export const MAINTENANCE_INTERVAL_MONTHS = 6;

/** Categorías con fecha de renovación / ciclo de vida */
export const RENEWAL_CATEGORIES = [
  "Mobiliario",
  "Vehiculo",
  "Electrodomestico",
  "Maquinaria",
  "Equipo de seguridad",
  "Herramientas",
] as const;

/** Categorías con mantenimiento preventivo periódico */
export const MAINTENANCE_CATEGORIES = [
  "Vehiculo",
  "Maquinaria",
  "Electrodomestico",
  "Equipo de seguridad",
] as const;

/** Categorías donde suele aplicar registrar varias unidades a la vez */
export const QUANTITY_CATEGORIES = [
  "Uniforme",
  "Papeleria",
  "Material de oficina",
  "Consumibles",
  "Herramientas",
  "Otros",
] as const;

/** Categorías que admiten estado Reparación */
export const REPAIR_CATEGORIES = [
  "Mobiliario",
  "Herramientas",
  "Vehiculo",
  "Electrodomestico",
  "Maquinaria",
  "Equipo de seguridad",
  "Otros",
] as const;

export function supportsQuantity(category: string) {
  return (QUANTITY_CATEGORIES as readonly string[]).includes(category);
}

export function supportsRenewal(category: string) {
  return (RENEWAL_CATEGORIES as readonly string[]).includes(category);
}

export function supportsMaintenance(category: string) {
  return (MAINTENANCE_CATEGORIES as readonly string[]).includes(category);
}

export function supportsRepair(category: string) {
  return (REPAIR_CATEGORIES as readonly string[]).includes(category);
}

export const CATEGORY_LABELS: Record<string, string> = {
  Mobiliario: "Mobiliario",
  Herramientas: "Herramientas",
  Vehiculo: "Vehículo",
  Uniforme: "Uniforme",
  Papeleria: "Papelería",
  "Equipo de seguridad": "Equipo de seguridad",
  Electrodomestico: "Electrodoméstico",
  "Material de oficina": "Material de oficina",
  Maquinaria: "Maquinaria",
  Consumibles: "Consumibles",
  Otros: "Otros",
};

export function addYears(date: Date, years: number) {
  const d = new Date(date);
  d.setFullYear(d.getFullYear() + years);
  return d;
}

export function addMonths(date: Date, months: number) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}
