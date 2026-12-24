import { AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import RequestQuotationItemDTO from "../types/quotes/request-quotation-item.dto";
import ResponseQuoteDTO from "../types/quotes/response-quote.dto";
import SimpleResponseQuoteDTO from "../types/quotes/simple-response-quote.dto";
import Api from "./api";

const QuotesService = {
  async getQuotation(id: UUIDTypes): Promise<AxiosResponse<ResponseQuoteDTO>> {
    const response = await Api.get("/api/v1/quotes/" + id);
    return response;
  },

  async getAllQuotes(): Promise<AxiosResponse<SimpleResponseQuoteDTO[]>> {
    const response = await Api.get("/api/v1/quotes");
    return response;
  },

  async createQuote(
    data: RequestQuotationItemDTO[],
  ): Promise<AxiosResponse<ResponseQuoteDTO[], RequestQuotationItemDTO[]>> {
    const response = await Api.post("/api/v1/quotes", data);
    return response;
  },
};

export default QuotesService;
