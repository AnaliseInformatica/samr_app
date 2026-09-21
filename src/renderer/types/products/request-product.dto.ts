import { UUIDTypes } from "uuid";

interface RequestProductDTO {
  supplierId: UUIDTypes;
  gixCode: string;
  factoryCode: string;
  description: string;
  line: string;
  family: string;
}

export default RequestProductDTO;
