import { UUIDTypes } from "uuid";

interface ResponseAddressDTO {
  id: UUIDTypes;
  cep: string;
  uf: string;
  city: string;
  neighborhood: string;
  street: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseAddressDTO;
