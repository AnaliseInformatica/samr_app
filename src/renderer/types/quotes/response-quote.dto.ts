import { UUIDTypes } from "uuid";
import SimpleResponseProductMetricDTO from "../product_metrics/simple-response-product-metric.dto";
import ResponseUserDTO from "../users/response-user.dto";

interface ResponseQuoteDTO {
  id: UUIDTypes;
  productMetric: SimpleResponseProductMetricDTO;
  user: ResponseUserDTO;
  quantity: number;
  messageModel: string;
  createdAt: Date;
}

export default ResponseQuoteDTO;
