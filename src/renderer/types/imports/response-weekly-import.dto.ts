import ResponseProductDTO from "../products/response-product.dto";
import SimpleResponseQuotationItemDTO from "../quotes/simple-response-quotation-item.dto";

interface ResponseWeeklyImportDTO {
  product: ResponseProductDTO;
  quotes: SimpleResponseQuotationItemDTO[];
}

export default ResponseWeeklyImportDTO;
