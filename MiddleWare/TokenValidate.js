const jwt = require("jsonwebtoken");

module.exports.auth = (req, res, next) => {
    console.log("Headers received:", req.headers);
    const tokenHeader = req.headers["authorization"];
    
    if (!tokenHeader) {
        console.log("Authorization header missing");
        return res.status(400).send({
            status: false,
            message: "Token required"
        });
    }

    const token = tokenHeader.startsWith("Bearer ") ? tokenHeader.split(" ")[1] : tokenHeader;
    // console.log("Extracted token:", token);

    try {
        const verified = jwt.verify(token, process.env.jwtSecret);
        // console.log("Token verification successful:", verified);
        
        if (verified) {
            return next();
        } else {
            console.log("Token verification failed");
            return res.status(401).send({
                status: false,
                message: "Invalid token"
            });
        }
    } catch (error) {
        console.log("Token verification error:", error.message);
        return res.status(500).send({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
