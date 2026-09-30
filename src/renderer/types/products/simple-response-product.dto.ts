import { UUIDTypes } from "uuid";

interface SimpleResponseProductDTO {
  id: UUIDTypes;
  gixCode: string;
  factoryCode: string;
  description: string;
  line: string;
  family: string;
  brand: string;
  createdAt: Date;
  updatedAt: Date;
}

export default SimpleResponseProductDTO;
