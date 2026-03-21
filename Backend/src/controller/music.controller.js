const musicModel = require("../models/music.model")
const albumModel = require("../models/album.model")
const { uploadFile } = require("../services/storage.service")
const jwt = require("jsonwebtoken")

async function createMusic(req, res) {
    let token = req.cookies.token;

    // Also check Authorization header if cookie not found
    if (!token && req.headers.authorization) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

        if (decoded.role !== "artist") {
            return res.status(403).json({ message: "You dont have access to create an music" })
        }

        const { title } = req.body;
        const file = req.file;

        const result = await uploadFile(file.buffer.toString("base64"))

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: decoded.id
        })

        res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist
            }
        })
    } catch (err) {
        console.log(err)
        return res.status(401).json({ message: "Unauthorized" })
    }
}

    // catch (err) {

    //     console.log(err)
    //     return res.status(401).json({ message: "Unauthorized" })

    // }
// }

async function createAlbum(req, res) {
    let token = req.cookies.token;

    if (!token && req.headers.authorization) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

        if (decoded.role != "artist") {
            return res.status(403).json({ message: "You dont have access to create album" })
        }

        const { title, musics } = req.body;

        const album = await albumModel.create({
            title,
            artist: decoded.id,
            musics
        })

        res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics
            }
        })

    } catch (err) {
        console.log(err)
        return res.status(401).json({ message: "Unauthorized" })
    }
}

async function getAllMusic(req, res) {
    try {
        const musics = await musicModel.find().populate('artist', 'name email');
        
        res.status(200).json({
            message: "Musics retrieved successfully",
            musics: musics
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

async function getMusicById(req, res) {
    try {
        const { id } = req.params;
        
        const music = await musicModel.findById(id).populate('artist', 'name email');
        
        if (!music) {
            return res.status(404).json({ message: "Music not found" });
        }
        
        res.status(200).json({
            message: "Music retrieved successfully",
            music: music
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

async function getAllAlbums(req, res) {
    try {
        const albums = await albumModel.find().populate('artist', 'name email').populate('musics', 'title uri');
        
        res.status(200).json({
            message: "Albums retrieved successfully",
            albums: albums
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

async function getAlbumById(req, res) {
    try {
        const { id } = req.params;
        
        const album = await albumModel.findById(id).populate('artist', 'name email').populate('musics', 'title uri');
        
        if (!album) {
            return res.status(404).json({ message: "Album not found" });
        }
        
        res.status(200).json({
            message: "Album retrieved successfully",
            album: album
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = { createMusic, createAlbum, getAllMusic, getMusicById, getAllAlbums, getAlbumById }