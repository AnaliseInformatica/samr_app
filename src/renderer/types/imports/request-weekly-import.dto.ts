interface RequestWeeklyImportDTO {
  gixCode: number;
  brandId: string;
  lineId: string;
  familyId: string;
  factoryCode: string;
  description: string;
  priority: string;
  storage: number;
  toBuy: number;
  lastBought: number;
  lastValueSpend: number;
  lastBoughtAt: Date | null;
}

export default RequestWeeklyImportDTO;
