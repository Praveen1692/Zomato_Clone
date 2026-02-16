import jwt from "jsonwebtoken";
export const isAuth = async (req, res, next) => {
    try {
        const autHeader = req.headers.authorization;
        if (!autHeader || !autHeader.startsWith("Bearer ")) {
            res.status(401).json({ message: "Please login - No auth header" });
            return;
        }
        const token = autHeader.split(" ")[1];
        if (!token) {
            res.status(401).json({ message: "Please login - No token" });
            return;
        }
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        if (!decoded || !decoded.user) {
            res.status(401).json({ message: "Invalid token" });
            return;
        }
        req.user = decoded.user;
        next();
    }
    catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};
