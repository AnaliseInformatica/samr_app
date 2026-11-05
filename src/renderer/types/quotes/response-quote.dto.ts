import { UUIDTypes } from "uuid";
import ResponseProductMetricDTO from "../product_metrics/response-product-metric.dto";
import SimpleResponseSuppliersDTO from "../suppliers/simple-response-supplier.dto";
import ResponseUserDTO from "../users/response-user.dto";

interface ResponseQuoteDTO {
  id: UUIDTypes;
  productMetric: ResponseProductMetricDTO;
  user: ResponseUserDTO;
  suppliers: SimpleResponseSuppliersDTO;
  quantity: number;
  createdAt: Date;
}

export default ResponseQuoteDTO;
