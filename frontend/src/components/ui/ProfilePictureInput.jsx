import { useRef } from "react";
import Avatar from "./Avatar";
import { PICTURE_ACCEPT } from "../../validators/authValidator";

// Round preview plus a button that opens the file picker
export default function ProfilePictureInput({
  id = "profilePicture",
  label = "Profile picture",
  name,
  preview,
  onChange,
  error,
  optional = false,
  disabled = false,
  size = "lg",
}) {
  const inputRef = useRef(null);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-slate-900">
        {label}{" "}
        {optional && <span className="font-normal text-slate-500">(optional)</span>}
      </label>
      <div className="flex items-center gap-3">
        <Avatar
          name={name}
          src={preview}
          size={size}
          className={error ? "ring-2 ring-red-500" : ""}
        />
        <div className="flex flex-col gap-1">
          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="w-fit rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            {preview ? "Change picture" : "Choose picture"}
          </button>
          <p className="text-xs text-slate-500">PNG, JPG or WEBP, up to 1 MB</p>
        </div>
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={PICTURE_ACCEPT}
          aria-invalid={error ? "true" : "false"}
          onChange={(e) => {
            onChange(e.target.files?.[0] ?? null);
            // Lets the user pick the same file again after an error
            e.target.value = "";
          }}
          className="sr-only"
        />
      </div>
      {error && <p className="text-[0.78125rem] text-red-600">{error}</p>}
    </div>
  );
}
