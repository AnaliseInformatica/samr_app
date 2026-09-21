import { AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import RequestProductMetricDTO from "../types/product_metrics/request-product-metric.dto";
import ResponseProductMetricDTO from "../types/product_metrics/response-product-metric.dto";
import SimpleResponseProductMetricDTO from "../types/product_metrics/simple-response-product-metric.dto";
import Api from "./api";

const ProductMetricsService = {
  async getAllProductMetrics(): Promise<
    AxiosResponse<SimpleResponseProductMetricDTO[]>
  > {
    const response = await Api.get("/api/v1/products/metrics");
    return response;
  },

  async getProductMetric(
    id: UUIDTypes,
  ): Promise<AxiosResponse<ResponseProductMetricDTO>> {
    const response = await Api.get("/api/v1/products/metrics/" + id);
    return response;
  },

  async getProductMetricsByProduct(
    productId: UUIDTypes,
  ): Promise<AxiosResponse<SimpleResponseProductMetricDTO[]>> {
    const response = await Api.get(
      "/api/v1/products/" + productId + "/metrics",
    );
    return response;
  },

  async createProductMetric(
    data: RequestProductMetricDTO,
  ): Promise<AxiosResponse<ResponseProductMetricDTO>> {
    const response = await Api.post("/api/v1/products/metrics", data);
    return response;
  },
};

export default ProductMetricsService;
