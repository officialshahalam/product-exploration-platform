import redis from "../configs/radis/index.js";
export const userRegistration = async (_req, res, next) => {
    try {
        await redis.set(`otp_spam_lock`, "locked", "EX", 3600);
        return res.status(200).json({
            message: "OTP sent to email ! please Verify your account",
        });
    }
    catch (e) {
        return next(e);
    }
};
//# sourceMappingURL=auth.controller.js.map