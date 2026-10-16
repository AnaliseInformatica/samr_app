import { UUIDTypes } from "uuid";
import SimpleResponseBrandsDTO from "../brands/simple-response-brands.dto";
import SimpleResponseProductMetricDTO from "../product_metrics/simple-response-product-metric.dto";

interface ResponseProductDTO {
  id: UUIDTypes;
  brand: SimpleResponseBrandsDTO;
  productMetric: SimpleResponseProductMetricDTO;
  gixCode: number;
  factoryCode: string;
  description: string;
  line: string;
  family: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseProductDTO;
