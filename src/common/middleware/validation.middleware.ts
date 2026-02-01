import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { apiErrorResponse } from '../utils/api_response';

/**
 * Validation middleware factory
 * Creates middleware to validate request body, params, or query against a Zod schema
 */
export const validateRequest = (schema: ZodSchema, source: 'body' | 'params' | 'query' = 'body') => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const dataToValidate = source === 'body' ? req.body : source === 'params' ? req.params : req.query;
      const validatedData = schema.parse(dataToValidate);

      // Attach validated data to request
      if (source === 'body') {
        req.body = validatedData;
      } else if (source === 'params') {
        req.params = validatedData as any;
      } else {
        req.query = validatedData as any;
      }

      next();
    } catch (error: any) {
      if (error instanceof ZodError) {
        const errors = error.issues.map((issue: any) => ({
          field: issue.path.join('.') || 'unknown',
          message: issue.message,
        }));

        return res.status(400).json(
          apiErrorResponse(
            400,
            'Validation Error'
          )
        );
      }

      return res.status(400).json(
        apiErrorResponse(400, 'Invalid request data')
      );
    }
  };
};

/**
 * Validation middleware for request body
 */
export const validateBody = (schema: ZodSchema) => validateRequest(schema, 'body');

/**
 * Validation middleware for request params
 */
export const validateParams = (schema: ZodSchema) => validateRequest(schema, 'params');

/**
 * Validation middleware for request query
 */
export const validateQuery = (schema: ZodSchema) => validateRequest(schema, 'query');
