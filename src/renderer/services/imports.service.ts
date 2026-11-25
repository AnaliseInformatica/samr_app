import { AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import RequestWeeklyImportDTO from "../types/imports/request-weekly-import.dto";
import ResponseImportDTO from "../types/imports/response-import.dto";
import ResponseWeeklyImportDTO from "../types/imports/response-weekly-import.dto";
import SimpleResponseImportDTO from "../types/imports/simple-response-import.dto";
import PaginationRequest, { pageToString } from "../types/pagination.request";
import Api from "./api";

const ImportsService = {
  async getAllImports(): Promise<AxiosResponse<SimpleResponseImportDTO[]>> {
    const response = Api.get("/api/v1/imports");
    return response;
  },

  async getImport(id: UUIDTypes): Promise<AxiosResponse<ResponseImportDTO>> {
    const response = Api.get("/api/v1/imports/" + id);
    return response;
  },

  async searchWeeklyImport(
    pagination: PaginationRequest,
  ): Promise<AxiosResponse<ResponseWeeklyImportDTO[]>> {
    const response = Api.get(
      "/api/v1/imports/weekly/search?" + pageToString(pagination),
    );
    return response;
  },

  async weeklyImport(
    data: RequestWeeklyImportDTO[],
  ): Promise<
    AxiosResponse<ResponseWeeklyImportDTO[], RequestWeeklyImportDTO[]>
  > {
    const response = Api.post("/api/v1/imports/weekly", data);
    return response;
  },

  async deleteWeeklyImport(): Promise<AxiosResponse<void>> {
    const response = Api.delete("/api/v1/imports/weekly");
    return response;
  },

};

export default ImportsService;
