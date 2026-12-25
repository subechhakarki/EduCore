import multer from "multer";
import { AppError } from "../utils/AppError.js";
import { MAX_PICTURE_BYTES, PICTURE_TYPES } from "../constants/pictureRules.js";

// Reads multipart/form-data. The text fields go to req.body and the picture
// goes to req.file. The file stays in memory until the controller has checked
// everything, so a rejected request never leaves a file behind.
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_PICTURE_BYTES, files: 1 },
    fileFilter: (req, file, callback) => {
        if (PICTURE_TYPES.includes(file.mimetype)) {
            callback(null, true);
        } else {
            callback(new AppError("Profile picture must be a PNG, JPG or WEBP image", 400));
        }
    },
});

// The form field must be called profilePicture
export const uploadPicture = upload.single("profilePicture");
