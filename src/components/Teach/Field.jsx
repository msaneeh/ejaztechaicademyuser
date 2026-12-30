const Field = ({ label, error, required, children }) => (
  <div>
    <label className="mb-1.5 block text-xs font-medium text-ink">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
  </div>
);

export default Field;