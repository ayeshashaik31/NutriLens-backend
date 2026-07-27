import multer from "multer";

const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, callback) => {
        const allowedTypes = [
             "image/jpeg",
             "image/png",
             "image/webp",
        ];

        if(!allowedTypes.includes(file.mimetype)){
            return callback(
                new Error("Only JPG, PNG and WEBP images are allowed")
            );
        }

        callback(null, true)
    }
});

export default upload