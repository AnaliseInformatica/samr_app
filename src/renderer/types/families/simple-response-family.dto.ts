import { UUIDTypes } from "uuid";

interface SimpleResponseFamilyDTO {
  id: UUIDTypes;
  line_id: UUIDTypes;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export default SimpleResponseFamilyDTO;
