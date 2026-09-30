import { UUIDTypes } from "uuid";
import ResponseAddressDTO from "./response-address.dto";
import ResponseLegalEntityDTO from "./response-legal-entity.dto";
import ResponseNaturalPersonDTO from "./response-natural-person.dto";

interface ResponseSupplierDTO {
  id: UUIDTypes;
  legalEntity?: ResponseLegalEntityDTO;
  naturalPerson?: ResponseNaturalPersonDTO;
  address: ResponseAddressDTO;
  gixCode: string;
  email: string;
  phoneNumber1: string;
  phoneNumber2: string;
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseSupplierDTO;
