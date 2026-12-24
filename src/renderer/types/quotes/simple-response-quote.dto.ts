import { UUIDTypes } from "uuid";

interface SimpleResponseQuoteDTO {
  id: UUIDTypes;
  user: UUIDTypes;
  code: string;
  createdAt: Date;
}

export default SimpleResponseQuoteDTO;
