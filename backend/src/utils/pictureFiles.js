import { randomUUID } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { PICTURES_DIR, PICTURES_URL } from "../config/uploads.js";

// Looks at the first bytes of the file to see what it really is, because the
// file name and type sent by the browser can be faked.
export function pictureExtension(buffer) {
    if (buffer.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") return "png";
    if (buffer.subarray(0, 3).toString("hex") === "ffd8ff") return "jpg";
    if (
        buffer.subarray(0, 4).toString("latin1") === "RIFF" &&
        buffer.subarray(8, 12).toString("latin1") === "WEBP"
    ) {
        return "webp";
    }
    return null;
}

// Saves the picture under a random name and returns its public path
export async function savePicture(buffer) {
    const fileName = `${randomUUID()}.${pictureExtension(buffer)}`;
    await mkdir(PICTURES_DIR, { recursive: true });
    await writeFile(path.join(PICTURES_DIR, fileName), buffer);
    return `${PICTURES_URL}/${fileName}`;
}

// Deletes an old picture. Does nothing when there is no picture.
export async function removePicture(publicPath) {
    if (!publicPath?.startsWith(`${PICTURES_URL}/`)) return;
    await rm(path.join(PICTURES_DIR, path.basename(publicPath)), { force: true });
}
