import { startTransition, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import ConfirmDialog from "../ui/ConfirmDialog";
import PasswordInput from "../ui/PasswordInput";
import { deleteAccount } from "../../api/authApi";
import { useAuth } from "../../context/authContext";

// Asks for the password in a dialog, then deletes the account and logs out
export default function DeleteAccount() {
  const { updateUser } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  function close() {
    if (deleting) return;
    setOpen(false);
    setPassword("");
    setError("");
  }

  async function handleDelete() {
    if (!password) {
      setError("Enter your password to delete your account");
      return;
    }
    setDeleting(true);
    setError("");
    try {
      await deleteAccount(password);
      // Both in one update, so the login page opens with this message
      startTransition(() => {
        navigate("/login", { replace: true, state: { deleted: "Your account was deleted." } });
        updateUser(null);
      });
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  }

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="w-full border-red-600! text-red-600! hover:bg-red-50! sm:w-fit"
      >
        Delete my account
      </Button>
      <ConfirmDialog
        open={open}
        title="Delete your account?"
        message="This cannot be undone."
        confirmLabel="Delete account"
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={close}
      >
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!deleting) handleDelete();
          }}
        >
          <PasswordInput
            id="delete-password"
            name="password"
            label="Your password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            error={error}
          />
        </form>
      </ConfirmDialog>
    </>
  );
}
