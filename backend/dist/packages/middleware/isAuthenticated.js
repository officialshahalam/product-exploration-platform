import jwt from "jsonwebtoken";
import prisma from "../../configs/prisma/index.js";
const isAuthenticated = async (req, res, next) => {
    try {
        const token = req.cookies["access_token"] || req.headers.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Unauthorized! Token missing" });
        }
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        }
        catch (err) {
            if (err.name === "TokenExpiredError") {
                return res.status(401).json({ message: "Access token expired" });
            }
            return res.status(401).json({ message: "Invalid access token" });
        }
        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
            include: {
                avatar: true,
            },
        });
        if (!user) {
            return res.status(401).json({ message: "Account not found" });
        }
        req.user = user;
        req.role = decoded.role;
        next();
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error", error });
    }
};
export default isAuthenticated;
//# sourceMappingURL=isAuthenticated.js.map