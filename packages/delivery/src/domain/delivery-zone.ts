export type DeliveryZone = {
  id: string;
  name: string;
  baseFeeMinor: number;
  postalCodes?: string[];
  polygonGeoJson?: string;
  sameDayCutoffHour?: number;
  active: boolean;
};
