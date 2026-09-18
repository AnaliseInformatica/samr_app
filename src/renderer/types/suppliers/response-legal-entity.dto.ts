import { UUIDTypes } from "uuid";

interface ResponseLegalEntityDTO {
  id: UUIDTypes;
  cnpj: string;
  businessName: string;
  commercialName: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseLegalEntityDTO;
