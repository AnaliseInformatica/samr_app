interface PaginationResponse {
  page?: number;
  size?: number;
  sort?: string;
  query?: string;
  kwargs?: Record<string, any>;
}

export function pageToString(pagination: PaginationResponse): string {
  return Object.entries(pagination)
    .filter(([_, value]) => value)
    .flatMap(([key, value]) =>
      typeof value === "object"
        ? Object.entries(value).map(([k, v]) => `${k}=${v}`)
        : `${key}=${value}`,
    )
    .join("&");
}

export default PaginationResponse;
