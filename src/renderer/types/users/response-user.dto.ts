import { UUIDTypes } from "uuid";
import ResponseRoleDTO from "./response-role.dto";

interface ResponseUserDTO {
  id: UUIDTypes;
  role: ResponseRoleDTO;
  displayName: string;
  email: string;
  phoneNumber: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseUserDTO;
