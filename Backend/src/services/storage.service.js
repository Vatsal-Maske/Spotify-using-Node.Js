const fs = require("fs")
const path = require("path")

let client = null
if (process.env.IMAGEKIT_PRIVATE_KEY && process.env.IMAGEKIT_PUBLIC_KEY && process.env.IMAGEKIT_URL_ENDPOINT) {
    const { ImageKit } = require("@imagekit/nodejs")
    client = new ImageKit({
        publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
        urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
    })
}

async function uploadFile(file){
    if (client) {
        const result = await client.files.upload({
            file,
            fileName: `music-${Date.now()}`,
            folder: "spotify-clone"
        })
        return result
    }

    // fallback local file storage (base64 -> binary)
    const uploadsDir = path.join(__dirname, "..", "uploads")
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })

    // file input is base64 string from buffer.toString("base64")
    const fileBuffer = Buffer.from(file, "base64")
    const filename = `music-${Date.now()}.mp3`
    const filepath = path.join(uploadsDir, filename)
    fs.writeFileSync(filepath, fileBuffer)

    return {
        url: `http://localhost:3000/uploads/${filename}`
    }
}

module.exports = { uploadFile }