const express = require("express");
const musicController = require("../controller/music.controller");
const multer = require("multer");
const authMiddleware = require("../middleware/auth.middleware");

const upload = multer({
    storage:multer.memoryStorage()
});

const router = express.Router();

router.post("/upload", authMiddleware.authArtist, upload.single("music"), musicController.createMusic);
router.post("/album", authMiddleware.authArtist, musicController.createAlbum);

router.get("/", musicController.getAllMusic);
router.get("/:id", musicController.getMusicById);
router.get("/album/all", musicController.getAllAlbums);
router.get("/album/:id", musicController.getAlbumById);

module.exports = router;