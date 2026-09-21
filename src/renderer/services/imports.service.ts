import { AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import ResponseImportDTO from "../types/imports/response-import.dto";
import SimpleResponseImportDTO from "../types/imports/simple-response-import.dto";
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
};

export default ImportsService;
