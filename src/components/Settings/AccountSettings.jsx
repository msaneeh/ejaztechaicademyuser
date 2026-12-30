import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { CheckCircle2, Pencil, X } from "lucide-react";

const STORAGE_KEY = "ejaztech_tutor_profile";

const getSavedProfile = (user) => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    name: user?.name || "Student Name",
    email: user?.email || "student@ejaztech.ai",
    bio:
      "Frontend developer passionate about building clean, accessible user interfaces.",
  };
};

const AccountSettings = () => {
  const { user } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  // Committed (saved) values
  const [profile, setProfile] = useState(() => getSavedProfile(user));

  // Draft values while editing
  const [draft, setDraft] = useState(profile);

  const handleEdit = () => {
    setDraft(profile); // start editing from last saved values
    setSaved(false);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraft(profile); // discard changes
    setIsEditing(false);
  };

  const handleChange = (field) => (e) => {
    setDraft((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Persist locally (no API)
    setProfile(draft);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      console.warn("Could not persist profile locally.");
    }

    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const inputBase =
    "h-10 w-full rounded-xl border border-ink-line bg-background px-4 text-sm text-ink outline-none focus:border-ink/30 focus:ring-2 focus:ring-ink/5 disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-ink/5";

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-ink">Account Information</h2>
          <p className="text-sm text-ink-soft">Update your basic profile details.</p>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={handleEdit}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink-line px-4 py-2 text-sm font-medium text-ink transition hover:bg-ink/5"
          >
            <Pencil className="h-4 w-4" />
            Edit
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink">
              Full Name
            </label>
            <input
              type="text"
              value={draft.name}
              onChange={handleChange("name")}
              disabled={!isEditing}
              className={inputBase}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink">
              Email Address
            </label>
            <input
              type="email"
              value={draft.email}
              onChange={handleChange("email")}
              disabled={!isEditing}
              className={inputBase}
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-ink">Bio</label>
          <textarea
            rows={3}
            value={draft.bio}
            onChange={handleChange("bio")}
            disabled={!isEditing}
            className="w-full resize-none rounded-xl border border-ink-line bg-background p-4 text-sm text-ink outline-none focus:border-ink/30 focus:ring-2 focus:ring-ink/5 disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-ink/5"
          />
        </div>

        <div className="flex items-center justify-between border-t border-ink-line pt-6">
          {saved ? (
            <span className="flex items-center gap-2 text-sm text-green-600">
              <CheckCircle2 className="h-4 w-4" /> Changes saved
            </span>
          ) : (
            <span />
          )}

          {isEditing && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex items-center gap-2 rounded-full border border-ink-line px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink/5"
              >
                <X className="h-4 w-4" />
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-canvas transition hover:opacity-90"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default AccountSettings;