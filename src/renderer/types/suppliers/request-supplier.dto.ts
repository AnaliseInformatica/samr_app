import RequestAddressDTO from "./request-address.dto";
import RequestLegalEntityDTO from "./request-legal-entity.dto";
import RequestNaturalPersonDTO from "./request-natural-person.dto";

interface RequestSupplierDTO {
  legalEntity?: RequestLegalEntityDTO;
  naturalPerson?: RequestNaturalPersonDTO;
  address: RequestAddressDTO;
  gixCode: number;
  email: string;
  phoneNumber1: string;
  phoneNumber2: string;
}

export default RequestSupplierDTO;
