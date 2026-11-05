import { UUIDTypes } from "uuid";
import ResponseProductDTO from "../products/response-product.dto";

interface ResponseBrandsDTO {
  id: UUIDTypes;
  name: string;
  products: ResponseProductDTO[];
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseBrandsDTO;
