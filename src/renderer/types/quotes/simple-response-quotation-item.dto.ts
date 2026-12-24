import { UUIDTypes } from "uuid";

interface SimpleResponseQuotationItemDTO {
  id: UUIDTypes;
  code: string;
  productMetricId: UUIDTypes;
  quantity: number;
  createdAt: Date;
}

export default SimpleResponseQuotationItemDTO;