"use server";

import axios, { AxiosRequestConfig } from "axios";
import { envConfig } from "../../envConfig";
import { ApiResponse } from "@/actions/private/apiConfig/config";

const publicApiClient = axios.create({
  baseURL: envConfig.apiUrl,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function apiPublicRequest<T = any>(
  endpoint: string,
  options: {
    method?: "GET" | "POST";
    data?: any;
    params?: Record<string, any>;
    config?: AxiosRequestConfig;
  } = {},
): Promise<ApiResponse<T>> {
  const { method = "GET", data, params, config } = options;

  try {
    const response = await publicApiClient.request<T>({
      url: endpoint,
      method,
      data,
      params,
      ...config,
    });

    return {
      success: true,
      data: response.data,
      status: response.status,
    };
  } catch (error: any) {
    return {
      success: false,
      status: error.response?.status || 500,
      error:
        error.response?.data?.message || "Error al obtener información pública",
    };
  }
}
//IO
