import { UUIDTypes } from "uuid";

interface SimpleResponseLineDTO {
  id: UUIDTypes;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export default SimpleResponseLineDTO;
