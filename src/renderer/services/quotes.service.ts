import { AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import RequestQuoteDTO from "../types/quotes/request-quote.dto";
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
    data: RequestQuoteDTO[],
  ): Promise<AxiosResponse<ResponseQuoteDTO[], RequestQuoteDTO[]>> {
    const response = await Api.post("/api/v1/quotes", data);
    return response;
  },
  
};

export default QuotesService;
