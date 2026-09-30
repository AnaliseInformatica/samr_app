import { AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import RequestRoleDTO from "../types/users/request-role.dto";
import ResponseRoleDTO from "../types/users/response-role.dto";
import Api from "./api";

const RolesService = {
  async getAllRoles(): Promise<AxiosResponse<ResponseRoleDTO[]>> {
    const response = Api.get("/api/v1/roles");
    return response;
  },

  async getRole(id: UUIDTypes): Promise<AxiosResponse<ResponseRoleDTO>> {
    const response = Api.get("/api/v1/roles/" + id);
    return response;
  },

  async updateRole(
    id: UUIDTypes,
    data: RequestRoleDTO,
  ): Promise<AxiosResponse<ResponseRoleDTO, RequestRoleDTO>> {
    const response = Api.put("/api/v1/roles/" + id, data);
    return response;
  },
};

export default RolesService;
