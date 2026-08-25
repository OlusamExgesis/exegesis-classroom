export const HONEYPOT_FIELD = "company";

export function Honeypot() {
  return (
    <div aria-hidden className="hidden">
      <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
      <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
