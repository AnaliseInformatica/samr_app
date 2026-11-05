import { UUIDTypes } from "uuid";
import ResponseFamilyDTO from "../families/response-family.dto";
import SimpleResponseFamilyDTO from "../families/simple-response-family.dto";

interface ResponseLinesDTO {
  id: UUIDTypes;
  name: string;
  families: ResponseFamilyDTO[];
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseLinesDTO;
