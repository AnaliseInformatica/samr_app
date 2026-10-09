import { UUIDTypes } from "uuid";
import SimpleResponseSuppliersDTO from "../suppliers/simple-response-supplier.dto";

interface ResponseBrandsDTO {
  id: UUIDTypes;
  name: string;
  suppliers: SimpleResponseSuppliersDTO;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseBrandsDTO;
