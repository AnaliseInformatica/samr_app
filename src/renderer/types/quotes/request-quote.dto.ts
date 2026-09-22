import { UUIDTypes } from "uuid";

interface RequestQuoteDTO {
  productMetricId: UUIDTypes;
  userId: UUIDTypes;
  quantity: number;
  messageModel: string;
}

export default RequestQuoteDTO;
