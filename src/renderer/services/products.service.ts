import { AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import PaginationRequest, { pageToString } from "../types/pagination.request";
import RequestProductDTO from "../types/products/request-product.dto";
import ResponseProductDTO from "../types/products/response-product.dto";
import SimpleResponseProductDTO from "../types/products/simple-response-product.dto";
import Api from "./api";

const ProductsService = {
  async getAllProducts(): Promise<AxiosResponse<SimpleResponseProductDTO[]>> {
    const response = await Api.get("/api/v1/products");
    return response;
  },

  async getProduct(id: UUIDTypes): Promise<AxiosResponse<ResponseProductDTO>> {
    const response = await Api.get("/api/v1/products/" + id);
    return response;
  },

  async searchProducts(
    pagination: PaginationRequest,
  ): Promise<AxiosResponse<ResponseProductDTO[]>> {
    const response = await Api.get(
      "/api/v1/products/search?" + pageToString(pagination),
    );
    return response;
  },

  async exportProducts(): Promise<AxiosResponse<ArrayBuffer>> {
    const response = await Api.get("/api/v1/products/export", { responseType: 'blob' });
    return response;
  },

  async createProduct(
    data: RequestProductDTO,
  ): Promise<AxiosResponse<ResponseProductDTO, RequestProductDTO>> {
    const response = await Api.post("/api/v1/products", data);
    return response;
  },

  async importProduct(
    data: RequestProductDTO[],
  ): Promise<AxiosResponse<void, RequestProductDTO[]>> {
    const response = await Api.post("/api/v1/products/import", data);
    return response;
  },

  async updateProduct(
    id: UUIDTypes,
    data: RequestProductDTO,
  ): Promise<AxiosResponse<ResponseProductDTO, RequestProductDTO>> {
    const response = await Api.put("/api/v1/products/" + id, data);
    return response;
  },

  async deleteProduct(id: UUIDTypes): Promise<AxiosResponse<void>> {
    const response = await Api.delete("/api/v1/products/" + id);
    return response;
  },
};

export default ProductsService;
