import ResponseRoleDTO from "./response-role.dto";

interface ResponseUserDTO {
  id: string;
  role: ResponseRoleDTO;
  displayName: string;
  email: string;
  phoneNUmber: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseUserDTO;
