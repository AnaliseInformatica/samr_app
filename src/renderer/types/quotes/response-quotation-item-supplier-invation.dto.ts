import { UUIDTypes } from "uuid";
import SimpleResponseSuppliersDTO from "../suppliers/simple-response-supplier.dto";

interface ResponseQuotationItemSupplierInvitationsDTO {
  id: UUIDTypes;
  supplier: SimpleResponseSuppliersDTO;
  messageModel: string;
}

export default ResponseQuotationItemSupplierInvitationsDTO;
