import { Axios, AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import PaginationRequest, { pageToString } from "../types/pagination.request";
import RequestSupplierDTO from "../types/suppliers/request-supplier.dto";
import ResponseSupplierDTO from "../types/suppliers/response-supplier.dto";
import Api from "./api";

const SupplierService = {
  async getAllSuppliers(): Promise<AxiosResponse<ResponseSupplierDTO[]>> {
    const response = await Api.get("/api/v1/suppliers");
    return response;
  },

  async getSupplier(
    id: UUIDTypes,
  ): Promise<AxiosResponse<ResponseSupplierDTO>> {
    const response = await Api.get("/api/v1/suppliers/" + id);
    return response;
  },

  async searchSuppliers(
    pagination: PaginationRequest,
  ): Promise<AxiosResponse<ResponseSupplierDTO[]>> {
    const response = await Api.get(
      "/api/v1/suppliers/search?" + pageToString(pagination),
    );
    return response;
  },

  async exportSuppliers(): Promise<AxiosResponse<ArrayBuffer>> {
    const response = await Api.get("/api/v1/suppliers/export", { responseType: 'blob' });
    return response;
  },

  async createSupplier(
    data: RequestSupplierDTO,
  ): Promise<AxiosResponse<ResponseSupplierDTO, RequestSupplierDTO>> {
    const response = await Api.post("/api/v1/suppliers", data);
    return response;
  },

  async importSupplier(
    data: RequestSupplierDTO[],
  ): Promise<AxiosResponse<void, RequestSupplierDTO[]>> {
    const response = await Api.post("/api/v1/suppliers/import", data);
    return response;
  },

  async updateSupplier(
    id: UUIDTypes,
    data: RequestSupplierDTO,
  ): Promise<AxiosResponse<ResponseSupplierDTO, RequestSupplierDTO>> {
    const response = await Api.put("/api/v1/suppliers/" + id, data);
    return response;
  },

  async deleteSupplier(id: UUIDTypes): Promise<AxiosResponse<void>> {
    const response = await Api.delete("/api/v1/suppliers/" + id);
    return response;
  },
};

export default SupplierService;
