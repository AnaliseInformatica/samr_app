import { AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import ResponseFamilyDTO from "../types/families/response-family.dto";
import SimpleResponseFamilyDTO from "../types/families/simple-response-family.dto";
import PaginationRequest, { pageToString } from "../types/pagination.request";
import Api from "./api";

const FamiliesService = {
  async getFamily(id: UUIDTypes): Promise<AxiosResponse<ResponseFamilyDTO>> {
    const response = await Api.get("/api/v1/families/" + id);
    return response;
  },

  async getAllFamilies(
    id: UUIDTypes,
  ): Promise<AxiosResponse<SimpleResponseFamilyDTO[]>> {
    const response = await Api.get("/api/v1/families");
    return response;
  },

  async searchQuoteFamily(
    pagination: PaginationRequest,
  ): Promise<AxiosResponse<ResponseFamilyDTO[]>> {
    const response = await Api.get(
      "/api/v1/families/search?" + pageToString(pagination),
    );
    return response;
  },
};

export default FamiliesService;
