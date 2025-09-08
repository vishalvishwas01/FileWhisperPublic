const jwt = require('jsonwebtoken');

const ensureAuthenticated = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(403).json({ message: "unAuthorized jwt required" });
    }

    try {
        const decoded = jwt.verify(authHeader, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
         return res.status(403).json({ message: "unAuthorized jwt wrong or expired" });
    }
}

module.exports = { ensureAuthenticated };