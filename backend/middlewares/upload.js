// middleware/upload.js
const multer = require("multer");

// store files in memory (no saving to disk)
const storage = multer.memoryStorage();

const upload = multer({ storage });

module.exports = { upload };
