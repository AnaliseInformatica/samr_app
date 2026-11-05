import { UUIDTypes } from "uuid";

interface SimpleResponseProductMetricDTO {
  id: UUIDTypes;
  productId: UUIDTypes;
  importsId: UUIDTypes;
  priority: string;
  storage: number;
  toBuy: number;
  lastBought: number;
  lastValueSpend: string;
  lastBoughtAt: Date;
  createdAt: Date;
}

export default SimpleResponseProductMetricDTO;
