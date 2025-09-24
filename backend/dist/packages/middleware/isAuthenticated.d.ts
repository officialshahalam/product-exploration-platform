import type { Response, NextFunction } from "express";
declare const isAuthenticated: (req: any, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export default isAuthenticated;
//# sourceMappingURL=isAuthenticated.d.ts.map