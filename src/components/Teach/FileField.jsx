import { X, Upload } from 'lucide-react'

const FileField = ({ label, file, onFile, onRemove, accept = "image/*,application/pdf" }) => (
  <div>
    <label className="mb-1.5 block text-xs font-medium text-ink">{label}</label>
    {file ? (
      <div className="flex items-center justify-between rounded-xl border border-ink-line bg-background px-3 py-2">
        <span className="truncate text-xs text-ink-soft">{file.name}</span>
        <button type="button" onClick={onRemove} aria-label="Remove file"
          className="rounded-full p-1 text-ink-faint transition hover:text-ink">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    ) : (
      <label className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-ink-line bg-background text-xs text-ink-faint transition hover:border-ink/30 hover:text-ink-soft">
        <Upload className="h-3.5 w-3.5" />
        Choose file
        <input type="file" accept={accept} className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onFile(f);
          }} />
      </label>
    )}
  </div>
);

export default FileField;