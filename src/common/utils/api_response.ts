export interface ApiResponse<T = any> {
  status: number;
  message: string;
  data?: T;
  timestamp: string;
}

export interface ApiErrorResponse {
  status: number;
  message: string;
  error?: string;
  timestamp: string;
}

export const apiResponse = (
  status: number,
  message: string,
  data?: any
): ApiResponse => {
  return {
    status,
    message,
    ...(data && { data }),
    timestamp: new Date().toISOString(),
  };
};

export const apiErrorResponse = (
  status: number,
  message: string,
  error?: string
): ApiErrorResponse => {
  return {
    status,
    message,
    ...(error && { error }),
    timestamp: new Date().toISOString(),
  };
};
