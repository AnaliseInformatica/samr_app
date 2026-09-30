import { UUIDTypes } from "uuid";
import SimpleResponseProductMetricDTO from "../product_metrics/simple-response-product-metric.dto";

interface ResponseProductDTO {
  id: UUIDTypes;
  suppliers: string[];
  productMetric: SimpleResponseProductMetricDTO;
  gixCode: string;
  factoryCode: string;
  description: string;
  line: string;
  family: string;
  brand: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseProductDTO;
