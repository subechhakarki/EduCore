import multer from "multer";

export function errorHandler(err, req, res, next) {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON in request body" });
    }
    if (err.type === "entity.too.large") {
        return res.status(413).json({ message: "Request body is too large" });
    }
    if (err instanceof multer.MulterError) {
        const message = err.code === "LIMIT_FILE_SIZE"
            ? "Profile picture must be 1 MB or smaller"
            : "Send one picture in the profilePicture field";
        return res.status(400).json({ message });
    }
    if (err.code === "23505") {
        return res.status(409).json({ message: "Record already exists" });
    }
    const status = err.status || 500;
    if (status >= 500) {
        console.error(err);
    }
    res.status(status).json({
        message: status < 500 ? err.message : "Something went wrong on the server",
    });
}
