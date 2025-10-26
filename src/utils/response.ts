import { Response } from "express";

interface SuccessResponse<T = any> {
  success: true;
  data: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message?: string;
}

interface ErrorResponse {
  success: false;
  error: string;
  details?: any;
}

export const sendSuccess = <T = any>(
  res: Response,
  data: {
    data: T;
    pagination?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  },
  message?: string,
  statusCode: number = 200
): Response => {
  const response: SuccessResponse<T> = {
    success: true,
    data: data.data as T,
    pagination: data.pagination || undefined,
    ...(message && { message }),
  };
  return res.status(statusCode).json(response);
};

export const sendError = (
  res: Response,
  error: string,
  statusCode: number = 400,
  details?: any
): Response => {
  const response: ErrorResponse = {
    success: false,
    error,
    ...(details && { details }),
  };
  return res.status(statusCode).json(response);
};
