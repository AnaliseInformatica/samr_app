import { AxiosResponse } from "axios";
import type { UUIDTypes } from "uuid";
import ResponseLinesDTO from "../types/lines/response-lines.dto";
import SimpleResponseLineDTO from "../types/lines/simple-response-line.dto";
import Api from "./api";

const LinesService = {
  async getLine(id: UUIDTypes): Promise<AxiosResponse<ResponseLinesDTO>> {
    const response = await Api.get("/api/v1/lines/" + id);
    return response;
  },

  async getAllLines(): Promise<AxiosResponse<SimpleResponseLineDTO[]>> {
    const response = await Api.get("/api/v1/lines");
    return response;
  },
};

export default LinesService;
