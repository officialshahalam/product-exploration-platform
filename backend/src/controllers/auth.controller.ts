import type { NextFunction, Request, Response } from "express";
import redis from "../configs/radis";

export const userRegistration = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await redis.set(`otp_spam_lock`, "locked", "EX", 3600);
    return res.status(200).json({
      message: "OTP sent to email ! please Verify your account",
    });
  } catch (e) {
    return next(e);
  }
};
