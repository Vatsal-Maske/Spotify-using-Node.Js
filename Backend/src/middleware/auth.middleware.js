// request ke andar jo bhi data ata hai sab read kr sakter hai

// request ke andar jo bhi data ata hai usee modify kr sakter hai

// kisi bhi time par response send kar sakter hai

const jwt = require("jsonwebtoken")


async function authArtist(req, res, next) {
    let token = req.cookies.token;

    // Also check Authorization header if cookie not found
    if (!token && req.headers.authorization) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        // req.artist = decoded;
        if (decoded.role != "artist") {
            return res.status(403).json({ message: "You dont have access to create music" })
        }
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" })
    }

}

module.exports = {
    authArtist
}