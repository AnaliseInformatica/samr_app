import { AxiosResponse } from "axios";
import { UUIDTypes } from "uuid";
import PaginationRequest, { pageToString } from "../types/pagination.request";
import RequestUserDTO from "../types/users/request-user.dto";
import ResponseUserDTO from "../types/users/response-user.dto";
import Api from "./api";

const UsersService = {
  async getAllUsers(): Promise<AxiosResponse<ResponseUserDTO[]>> {
    const response = await Api.get("/api/v1/users");
    return response;
  },

  async getUser(id: UUIDTypes): Promise<AxiosResponse<ResponseUserDTO>> {
    const response = await Api.get("/api/v1/users/" + id);
    return response;
  },

  async searchUsers(
    pagination: PaginationRequest,
  ): Promise<AxiosResponse<ResponseUserDTO[]>> {
    const response = await Api.get<ResponseUserDTO[]>(
      "/api/v1/users/search?" + pageToString(pagination),
    );
    return response;
  },

  async createUser(
    data: RequestUserDTO,
  ): Promise<AxiosResponse<ResponseUserDTO, RequestUserDTO>> {
    const response = await Api.post("/api/v1/users", data);
    return response;
  },

  async updateUser(
    id: UUIDTypes,
    data: RequestUserDTO,
  ): Promise<AxiosResponse<ResponseUserDTO, RequestUserDTO>> {
    const response = await Api.put("/api/v1/users/" + id, data);
    return response;
  },

  async deleteUser(id: UUIDTypes): Promise<AxiosResponse<void>> {
    const response = await Api.delete("/api/v1/users/" + id);
    return response;
  },
};

export default UsersService;
