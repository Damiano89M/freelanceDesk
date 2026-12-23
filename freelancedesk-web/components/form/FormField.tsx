
type FormFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  as?: "input" | "textarea";
  disabled?: boolean;
};

export function FormField({ label, name, value, onChange, type = "text", as = "input", disabled }: FormFieldProps) {
  const className =
    "w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700 p-2";

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {as === "textarea" ? (
        <textarea name={name} value={value} onChange={onChange} className={className} disabled={disabled} />
      ) : (
        <input type={type} name={name} value={value} onChange={onChange} className={className} disabled={disabled} />
      )}
    </div>
  );
}