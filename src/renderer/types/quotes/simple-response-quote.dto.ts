import { UUIDTypes } from "uuid";

interface SimpleResponseQuoteDTO {
  id: UUIDTypes;
  productMetric: UUIDTypes;
  user: UUIDTypes;
  quantity: number;
  createdAt: Date;
}

export default SimpleResponseQuoteDTO;
