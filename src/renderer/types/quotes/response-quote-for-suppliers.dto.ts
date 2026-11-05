import { UUIDTypes } from "uuid";
import SimpleResponseSuppliersDTO from "../suppliers/simple-response-supplier.dto";

interface ResponseQuoteForSuppliersDTO {
  id: UUIDTypes;
  supplier: SimpleResponseSuppliersDTO;
  messageModel: string;
}

export default ResponseQuoteForSuppliersDTO;
