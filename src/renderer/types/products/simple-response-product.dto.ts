import { UUIDTypes } from "uuid";
import SimpleResponseProductMetricDTO from "../product_metrics/simple-response-product-metric.dto";

interface SimpleResponseProductDTO {
  id: UUIDTypes;
  brand: UUIDTypes;
  family: UUIDTypes;
  productMetric: SimpleResponseProductMetricDTO;
  gixCode: number;
  factoryCode: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export default SimpleResponseProductDTO;
