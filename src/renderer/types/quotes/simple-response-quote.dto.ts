import { UUIDTypes } from "uuid";

interface SimpleResponseQuoteDTO {
  id: UUIDTypes;
  productMetric: UUIDTypes;
  user: UUIDTypes;
  quantity: number;
  messageModel: string;
  createdAt: Date;
}

export default SimpleResponseQuoteDTO;
