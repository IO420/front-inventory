export function extractRows<T>(responseData: unknown): T[] {
  if (Array.isArray(responseData)) {
    return responseData as T[];
  }

  if (responseData && typeof responseData === "object") {
    const data = responseData as Record<string, unknown>;

    for (const key of ["data", "items", "results", "rows"]) {
      if (Array.isArray(data[key])) {
        return data[key] as T[];
      }
    }
  }

  return [];
}
//IO