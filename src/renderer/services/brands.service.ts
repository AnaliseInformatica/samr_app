import { AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import RequestBrandsDTO from "../types/brands/request-brands.dto";
import ResponseBrandsDTO from "../types/brands/response-brands.dto";
import SimpleResponseBrandsDTO from "../types/brands/simple-response-brands.dto";
import PaginationRequest, { pageToString } from "../types/pagination.request";
import Api from "./api";

const BrandService = {
  async getBrand(id: UUIDTypes): Promise<AxiosResponse<ResponseBrandsDTO>> {
    const response = await Api.get("/api/v1/brands/" + id);
    return response;
  },

  async getAllBrands(): Promise<AxiosResponse<SimpleResponseBrandsDTO[]>> {
    const response = await Api.get("/api/v1/brands");
    return response;
  },

  async searchQuoteBrand(
    pagination: PaginationRequest,
  ): Promise<AxiosResponse<ResponseBrandsDTO[]>> {
    const response = await Api.get(
      "/api/v1/brands/search?" + pageToString(pagination),
    );
    return response;
  },

  async createBrand(
    data: RequestBrandsDTO,
  ): Promise<AxiosResponse<ResponseBrandsDTO>> {
    const response = await Api.post("/api/v1/brands", data);
    return response;
  },

  async importBrand(
    data: RequestBrandsDTO[],
  ): Promise<AxiosResponse<ResponseBrandsDTO[]>> {
    const response = await Api.post("/api/v1/brands/import", data);
    return response;
  },

  async updateBrand(
    id: UUIDTypes,
    data: RequestBrandsDTO,
  ): Promise<AxiosResponse<ResponseBrandsDTO>> {
    const response = await Api.put("/api/v1/brands/" + id, data);
    return response;
  },

  async deleteBrand(id: UUIDTypes): Promise<AxiosResponse<void>> {
    const response = await Api.delete("/api/v1/brands/" + id);
    return response;
  },
};

export default BrandService;
