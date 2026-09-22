import ResponseProductDTO from "../products/response-product.dto";
import SimpleResponseQuoteDTO from "../quotes/simple-response-quote.dto";

interface ResponseWeeklyImportDTO {
  product: ResponseProductDTO;
  quotes: SimpleResponseQuoteDTO[];
}

export default ResponseWeeklyImportDTO;
