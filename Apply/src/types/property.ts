export interface Property {
  id: string;
  name: string;
  beds: number;
  baths: number;
  sqFt: number;
  price: number;
  originalPrice?: number;
}