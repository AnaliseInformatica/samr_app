import { UUIDTypes } from "uuid";
import SimpleResponseProductMetricDTO from "../product_metrics/simple-response-product-metric.dto";
import ResponseSupplierDTO from "../suppliers/response-supplier.dto";

interface ResponseProductDTO {
  id: UUIDTypes;
  supplier: ResponseSupplierDTO;
  productMetric: SimpleResponseProductMetricDTO;
  gixCode: string;
  factoryCode: string;
  description: string;
  line: string;
  family: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseProductDTO;
