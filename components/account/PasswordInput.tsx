type Props = { value: string; onChange: (value: string) => void; isNew?: boolean; invalid?: boolean };

/** Three hidden digits. Phones show the number keys. */
export function PasswordInput({ value, onChange, isNew, invalid }: Props) {
  return (
    <input
      type="password"
      dir="ltr"
      inputMode="numeric"
      maxLength={3}
      autoComplete={isNew ? "new-password" : "current-password"}
      aria-invalid={invalid}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
