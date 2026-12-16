import { PASSWORD_RULES } from "../../validators/authValidator";

// Live checklist under the register password field. Each rule turns
// blue with a tick once the password meets it.
export default function PasswordRules({ password }) {
  return (
    <ul aria-label="Password requirements" className="-mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
      {PASSWORD_RULES.map((rule) => {
        const met = rule.test(password);
        return (
          <li
            key={rule.label}
            className={`flex items-center gap-1.5 ${met ? "text-brand-700" : "text-slate-500"}`}
          >
            <span aria-hidden="true" className="w-3 text-center font-bold">
              {met ? "✓" : "•"}
            </span>
            {rule.label}
            <span className="sr-only">{met ? "(done)" : "(not yet)"}</span>
          </li>
        );
      })}
    </ul>
  );
}
