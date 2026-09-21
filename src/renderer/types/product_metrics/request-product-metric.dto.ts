import { UUIDTypes } from "uuid";

interface RequestProductMetricDTO {
  productId: UUIDTypes;
  priority: string;
  storage: number;
  toBuy: number;
  lastBought: number;
  lastValueSpend: number;
  lastBoughtAt: Date;
}

export default RequestProductMetricDTO;
