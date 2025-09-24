import { AuthError } from "../error-handler/index.js";
export const isUser = (req, _res, next) => {
    if (req.role !== "user") {
        return next(new AuthError("Access denied: User only"));
    }
    next();
};
export const isAdmin = (req, _res, next) => {
    if (req.role !== "admin") {
        return next(new AuthError("Access denied: Admin only"));
    }
    next();
};
//# sourceMappingURL=authorizeRoles.js.map