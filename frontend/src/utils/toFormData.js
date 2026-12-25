// Turns { name: "Maya", profilePicture: file } into FormData for the backend.
// Empty values are left out.
export function toFormData(values) {
  const form = new FormData();
  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined && value !== null) form.append(key, value);
  }
  return form;
}
