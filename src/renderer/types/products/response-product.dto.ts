import { UUIDTypes } from "uuid";
import SimpleResponseBrandsDTO from "../brands/simple-response-brands.dto";
import SimpleResponseFamilyDTO from "../families/simple-response-family.dto";
import SimpleResponseProductMetricDTO from "../product_metrics/simple-response-product-metric.dto";

interface ResponseProductDTO {
  id: UUIDTypes;
  brand: SimpleResponseBrandsDTO;
  family: SimpleResponseFamilyDTO;
  productMetric: SimpleResponseProductMetricDTO;
  gixCode: number;
  factoryCode: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseProductDTO;
