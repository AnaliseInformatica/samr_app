import { UUIDTypes } from "uuid";
import RequestQuoteForSuppliersDTO from "./request-quote-for-suppliers.dto";

interface RequestQuoteDTO {
  productMetricId: UUIDTypes;
  suppliers: RequestQuoteForSuppliersDTO[];
  quantity: number;
}

export default RequestQuoteDTO;
