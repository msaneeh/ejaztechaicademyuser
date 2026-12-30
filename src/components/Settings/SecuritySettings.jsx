import { useState } from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";

const SecuritySettings = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [toast, setToast] = useState(null); // { type: "success" | "error", message }

  const showToast = (type, message) => {
    setToast({ type, message });
    // Auto-dismiss
    setTimeout(() => {
      setToast((t) => (t?.message === message ? null : t));
    }, 3500);
  };

  const handleUpdatePassword = () => {
    // Basic validation
    if (!currentPassword || !newPassword || !confirmPassword) {
      showToast("error", "Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      showToast("error", "New password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast("error", "New password and confirmation do not match.");
      return;
    }

    // No API — simulate success
    // If you later add an API, replace this block with the fetch call.
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    showToast("success", "Password updated successfully.");
  };

  const inputBase =
    "h-10 w-full rounded-xl border border-ink-line bg-background px-4 text-sm text-ink outline-none focus:border-ink/30 focus:ring-2 focus:ring-ink/5";

  return (
    <div className="space-y-8">
      {/* Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg transition-all ${
            toast.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <XCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss"
            className="ml-2 rounded-full p-0.5 opacity-60 transition hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-ink">Security</h2>
        <p className="text-sm text-ink-soft">Manage your password and active sessions.</p>
      </div>

      {/* Change Password */}
      <div className="space-y-4 border-t border-ink-line pt-6">
        <h3 className="text-sm font-medium text-ink">Change Password</h3>
        <div className="max-w-sm space-y-3">
          <input
            type="password"
            placeholder="Current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className={inputBase}
          />
          <input
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className={inputBase}
          />
          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={inputBase}
          />
          <button
            type="button"
            onClick={handleUpdatePassword}
            className="rounded-full border border-ink-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-ink/5"
          >
            Update Password
          </button>
        </div>
      </div>

      {/* Sessions */}
      <div className="space-y-4 border-t border-ink-line pt-6">
        <h3 className="text-sm font-medium text-ink">Active Sessions</h3>
        <div className="flex items-center justify-between rounded-xl border border-ink-line p-4">
          <div>
            <p className="text-sm font-medium text-ink">Current Device</p>
            <p className="text-xs text-ink-faint">MacBook Pro · Lagos, Nigeria · Active now</p>
          </div>
          <span className="rounded-full bg-green-500/10 px-2.5 py-1 text-[10px] font-medium text-green-600 dark:text-green-400">
            This device
          </span>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;