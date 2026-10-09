import { UUIDTypes } from "uuid";

interface SimpleResponseBrandsDTO {
  id: UUIDTypes;
  name: string;
  suppliers: UUIDTypes[];
  createdAt: Date;
  updatedAt: Date;
}

export default SimpleResponseBrandsDTO;
