/**
 * API service configuration and utilities
 */

import { ApiResponse, ApiError } from '../types';
import { ApiError as ApiErrorClass } from '../utils/errors';

const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 30000;

export class ApiService {
  private timeout: number;

  constructor(timeout: number = API_TIMEOUT) {
    this.timeout = timeout;
  }

  /**
   * Fetch with timeout
   */
  private async fetchWithTimeout(
    url: string,
    options: RequestInit = {}
  ): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  /**
   * Generic GET request
   */
  async get<T>(url: string, options?: RequestInit): Promise<ApiResponse<T>> {
    try {
      const response = await this.fetchWithTimeout(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        ...options,
      });

      if (!response.ok) {
        throw new ApiErrorClass(response.status, `HTTP ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Generic POST request
   */
  async post<T>(url: string, body?: any, options?: RequestInit): Promise<ApiResponse<T>> {
    try {
      const response = await this.fetchWithTimeout(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        ...options,
        body: body ? JSON.stringify(body) : undefined,
      });

      if (!response.ok) {
        throw new ApiErrorClass(response.status, `HTTP ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Error handling
   */
  private handleError<T>(error: unknown): ApiResponse<T> {
    const apiError: ApiError = {
      code: 'UNKNOWN_ERROR',
      message: 'An unexpected error occurred',
    };

    if (error instanceof ApiErrorClass) {
      apiError.code = error.code;
      apiError.message = error.message;
      apiError.details = error.details;
    } else if (error instanceof Error) {
      if (error.name === 'AbortError') {
        apiError.code = 'TIMEOUT_ERROR';
        apiError.message = 'Request timeout';
      } else {
        apiError.message = error.message;
      }
    }

    return { success: false, error: apiError };
  }
}

export const apiService = new ApiService();
