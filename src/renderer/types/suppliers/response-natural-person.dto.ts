import { UUIDTypes } from "uuid";

interface ResponseNaturalPersonDTO {
  id: UUIDTypes;
  cpf: string;
  businessName: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseNaturalPersonDTO;
