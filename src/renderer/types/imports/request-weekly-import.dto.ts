interface RequestWeeklyImportDTO {
  gixCode: string;
  brandId: string;
  factoryCode: string;
  description: string;
  line: string;
  family: string;
  priority: string;
  storage: number;
  toBuy: number;
  lastBought: number;
  lastValueSpend: number;
  lastBoughtAt: number;
}

export default RequestWeeklyImportDTO;
