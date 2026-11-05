import ResponseUserDTO from "../users/response-user.dto";

interface ResponseSignInDTO {
  token: string;
  user: ResponseUserDTO;
}

export default ResponseSignInDTO;
