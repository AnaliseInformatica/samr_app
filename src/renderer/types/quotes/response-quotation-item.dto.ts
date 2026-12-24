import { UUIDTypes } from "uuid";
import SimpleResponseQuoteDTO from "./simple-response-quote.dto";
import SimpleResponseProductMetricDTO from "../product_metrics/simple-response-product-metric.dto";
import ResponseQuotationItemSupplierInvitationsDTO from "./response-quotation-item-supplier-invation.dto";

interface ResponseQuotationItemDTO {
  id: UUIDTypes;
  quotes: SimpleResponseQuoteDTO;
  productMetricId: SimpleResponseProductMetricDTO;
  suppliers: ResponseQuotationItemSupplierInvitationsDTO[];
  quantity: number;
  messageModel: string;
  createdAt: Date;
}

export default ResponseQuotationItemDTO;