import { UUIDTypes } from "uuid";
import RequestQuotationItemSupplierInvitationsDTO from "./request-quotation-item-supplier-invation.dto";

interface RequestQuotationItemDTO {
  productMetricId: UUIDTypes;
  quantity: number;
  suppliers: RequestQuotationItemSupplierInvitationsDTO[];
}

export default RequestQuotationItemDTO