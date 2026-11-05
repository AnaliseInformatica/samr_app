import { UUIDTypes } from "uuid";
import ResponseImportDTO from "../imports/response-import.dto";
import SimpleResponseProductDTO from "../products/simple-response-product.dto";

interface ResponseProductMetricDTO {
  id: UUIDTypes;
  product: SimpleResponseProductDTO;
  imports: ResponseImportDTO;
  priority: string;
  storage: number;
  toBuy: number;
  lastBought: number;
  lastValueSpend: string;
  lastBoughtAt: Date | undefined;
  createdAt: Date;
}

export default ResponseProductMetricDTO;
