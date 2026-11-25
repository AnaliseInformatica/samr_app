import { UUIDTypes } from "uuid";

interface ResponseTemplateDTO {
  id: UUIDTypes;
  name: string;
  status: string;
  category: string;
  language: string;
  components: {
    type: string;
    format: string;
    text: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

export default ResponseTemplateDTO;
