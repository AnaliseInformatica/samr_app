import { UUIDTypes } from "uuid";
import ResponseUserDTO from "../users/response-user.dto";
import ResponseQuotationItemDTO from "./response-quotation-item.dto";

interface ResponseQuoteDTO {
  id: UUIDTypes;
  user: ResponseUserDTO;
  code: string;
  createdAt: Date;
  items: ResponseQuotationItemDTO[];
}

export default ResponseQuoteDTO;
