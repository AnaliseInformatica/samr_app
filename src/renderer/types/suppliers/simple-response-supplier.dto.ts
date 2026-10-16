import { UUIDTypes } from "uuid";
import ResponseLegalEntityDTO from "./response-legal-entity.dto";
import ResponseNaturalPersonDTO from "./response-natural-person.dto";

interface SimpleResponseSuppliersDTO {
  id: UUIDTypes;
  gixCode: number;
  entity: ResponseLegalEntityDTO | ResponseNaturalPersonDTO;
  createdAt: Date;
  updatedAt: Date;
}

export default SimpleResponseSuppliersDTO;
