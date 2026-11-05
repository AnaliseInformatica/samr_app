import { UUIDTypes } from "uuid";
import ResponseAddressDTO from "./response-address.dto";
import ResponseLegalEntityDTO from "./response-legal-entity.dto";
import ResponseNaturalPersonDTO from "./response-natural-person.dto";

interface SimpleResponseSuppliersDTO {
  id: UUIDTypes;
  entity: ResponseLegalEntityDTO | ResponseNaturalPersonDTO;
  address: ResponseAddressDTO;
  gixCode: number;
  createdAt: Date;
  updatedAt: Date;
}

export default SimpleResponseSuppliersDTO;
