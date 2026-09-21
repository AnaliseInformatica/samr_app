import { UUIDTypes } from "uuid";
import SimpleResponseProductMetricDTO from "../product_metrics/simple-response-product-metric.dto";

interface ResponseImportDTO {
  id: UUIDTypes;
  productMetrics: SimpleResponseProductMetricDTO[];
  createdAt: Date;
}

export default ResponseImportDTO;
