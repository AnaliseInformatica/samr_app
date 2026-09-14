import { AxiosResponse } from "axios";
import PreSignInDTO from "../types/auth/pre-sign-in-dto";
import RequestSignInDTO from "../types/auth/request-sing-in.dto";
import ResponseSignInDTO from "../types/auth/response-sing-in.dto";
import Api from "./api";

const AuthService = {
  async sendCode(data: PreSignInDTO): Promise<AxiosResponse<void>> {
    const response = await Api.post("/api/v1/auth/send-sign-in-code", data);
    return response;
  },

  async singIn(
    data: RequestSignInDTO,
  ): Promise<AxiosResponse<ResponseSignInDTO>> {
    const response = await Api.post("/api/v1/auth/sign-in", data);
    return response;
  },
};

export default AuthService;
