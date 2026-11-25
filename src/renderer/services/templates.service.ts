import { AxiosResponse } from "axios";
import ResponseTemplateDTO from "../types/templates/response-template.dto";
import Api from "./api";

const TemplateService = {
  async getTemplates(): Promise<AxiosResponse<ResponseTemplateDTO[]>> {
    const response = await Api.get("/api/v1/message_templates");
    return response;
  },

  async updateTemplates(): Promise<AxiosResponse<ResponseTemplateDTO[]>> {
    const response = await Api.put("/api/v1/message_templates");
    return response;
  },
};

export default TemplateService;
