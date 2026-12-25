import { ipKeyGenerator, rateLimit } from "express-rate-limit";

// Stops someone from guessing passwords: after 10 failed logins for the same
// email from the same address, that email has to wait 15 minutes.
// Successful logins are not counted.
export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    keyGenerator: (req) => {
        const email = String(req.body?.email ?? "").trim().toLowerCase();
        return `${ipKeyGenerator(req.ip)}:${email}`;
    },
    message: { message: "Too many failed login attempts. Try again in 15 minutes" },
});
