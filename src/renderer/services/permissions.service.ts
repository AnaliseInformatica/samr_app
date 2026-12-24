import { AxiosResponse } from "axios";
import Api from "./api";

const PermissionService = {
  async getAllPermissions(): Promise<AxiosResponse<string[]>> {
    const response = await Api.get("/api/v1/permissions");
    return response;
  },
};

export default PermissionService;
