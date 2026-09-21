import { UUIDTypes } from "uuid";

interface SimpleResponseProductDTO {
  id: UUIDTypes;
  supplier: UUIDTypes;
  gixCode: string;
  factoryCode: string;
  description: string;
  line: string;
  family: string;
  createdAt: Date;
  updatedAt: Date;
}

export default SimpleResponseProductDTO;
