import { UUIDTypes } from "uuid";
import SimpleResponseLineDTO from "../lines/simple-response-line.dto";
import ResponseProductDTO from "../products/response-product.dto";

interface ResponseFamilyDTO {
  id: UUIDTypes;
  line: SimpleResponseLineDTO;
  products: ResponseProductDTO[];
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseFamilyDTO;
