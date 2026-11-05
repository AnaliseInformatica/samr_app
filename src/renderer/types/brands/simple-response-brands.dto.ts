import { UUIDTypes } from "uuid";

interface SimpleResponseBrandsDTO {
  id: UUIDTypes;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export default SimpleResponseBrandsDTO;
