import { ErrorRequestHandler } from "express";
import { AppError } from "../utils/httpError";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    res.status(err.status).json({ message: err.message, errors: err.errors });
    return;
  }
  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({ message: "Request body is not valid JSON." });
    return;
  }
  //Remaining errors that will reach here
  // 400: a URL that can't be decoded, or a request cut off mid-upload
  // 413: body too large
  // 415: unsupported charset or content encoding
  const status = (err as { status?: number }).status;
  if (typeof status === "number" && status >= 400 && status < 500) {
    res.status(status).json({
      message:
        status === 413 ? "Request body is too large." : "Invalid request.",
    });
    return;
  }
  console.error(err);
  res.status(500).json({ message: "Something went wrong. Please try again." });
};
