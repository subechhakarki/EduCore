// Reads a picked file (for example a profile picture) as a data URL,
// so it can be sent to the backend inside normal JSON
export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read the picture. Try another file."));
    reader.readAsDataURL(file);
  });
}
