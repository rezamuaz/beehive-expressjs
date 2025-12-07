import { Response } from "express";

export const success = (res: Response, data: any, message = "Success", status = 200) => {
  return res.status(status).json({ message, data, error: null });
};

export const fail = (
  res: Response,
  message = "Failed",
  error: any = null,
  status = 400
) => {
  return res.status(status).json({ message, data: null, error });
};

export const unauthorized = (res: Response, message = "Unauthorized", error: any = null) =>
  fail(res, message, error, 401);

export const forbidden = (res: Response, message = "Forbidden", error: any = null) =>
  fail(res, message, error, 403);

export const notFound = (res: Response, message = "Not Found", error: any = null) =>
  fail(res, message, error, 404);

export const serverError = (res: Response, message = "Internal Server Error", error: any = null) =>
  fail(res, message, error, 500);