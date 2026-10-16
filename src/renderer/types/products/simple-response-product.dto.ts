import { UUIDTypes } from "uuid";

interface SimpleResponseProductDTO {
  id: UUIDTypes;
  brand: UUIDTypes;
  gixCode: number;
  factoryCode: string;
  description: string;
  line: string;
  family: string;
  createdAt: Date;
  updatedAt: Date;
}

export default SimpleResponseProductDTO;
