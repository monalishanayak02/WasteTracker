const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    // 1. Grab the raw header
    const authHeader = req.headers.authorization;

    // 2. Check if the header exists and starts with "Bearer "
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    // 3. Split the string at the space to separate "Bearer" from the actual token
    // authHeader.split(" ") creates an array: ["Bearer", "eyJhbG..."]
    // We want the second item (index 1)
    const token = authHeader.split(" ")[1];

    try {
        // 4. Verify ONLY the token portion
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        // Tip: I added 'error.message' here so if it fails again, 
        // the server will tell you EXACTLY why it failed!
        res.status(401).json({ 
            message: "Invalid Token", 
            error: error.message 
        });
    }
};