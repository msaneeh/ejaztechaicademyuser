import { useRef, useState } from "react";
import {
  Settings,
  Mail,
  MapPin,
  Calendar,
  Camera,
  Edit3,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";

const MAX_FILE_SIZE_MB = 5;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

const ProfileHeader = ({ user, userProfile, onAvatarChange }) => {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const handleCameraClick = () => {
    setError("");
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Please choose a JPG, PNG, WEBP, or GIF image.");
      e.target.value = "";
      return;
    }

    // Validate size
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(`Image must be smaller than ${MAX_FILE_SIZE_MB}MB.`);
      e.target.value = "";
      return;
    }

    // Show instant preview
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    setError("");
    setIsUploading(true);

    try {
      // Hand off to parent to upload / persist.
      // Parent is responsible for calling the API and updating `user.avatar`.
      await onAvatarChange?.(file);
    } catch {
      setError("Upload failed. Please try again.");
      setPreview(null); // revert to existing avatar
      URL.revokeObjectURL(objectUrl);
    } finally {
      setIsUploading(false);
      e.target.value = ""; // allow re-selecting the same file
    }
  };

  const avatarSrc = preview || user?.avatar || "/logo.jpg";

  return (
    <section className="overflow-hidden rounded-3xl border border-ink-line bg-surface">
      {/* Cover Image */}
      <div className="relative h-32 w-full overflow-hidden bg-ink/5 sm:h-48">
        <img
          src="/logo.jpg"
          alt="Cover"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/20" />
      </div>

      <div className="px-6 pb-8 sm:px-10">
        {/* Avatar & Actions */}
        <div className="relative -mt-12 flex flex-col gap-4 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="relative inline-flex">
            <img
              src={avatarSrc}
              alt={user?.name || "Profile"}
              className="h-24 w-24 rounded-full border-4 border-surface bg-canvas object-cover sm:h-32 sm:w-32"
            />

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED_TYPES.join(",")}
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Camera / upload button */}
            <button
              type="button"
              onClick={handleCameraClick}
              disabled={isUploading}
              aria-label="Change profile picture"
              className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full border border-ink-line bg-surface text-ink-soft shadow-sm transition hover:bg-ink/5 hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isUploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Camera className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/settings"
              className="inline-flex h-10 items-center justify-center rounded-full bg-ink px-5 text-sm font-medium text-canvas transition hover:opacity-90"
            >
              <Settings className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Settings</span>
            </Link>
          </div>
        </div>

        {/* Upload error */}
        {error && (
          <p className="mt-3 text-xs text-red-600" role="alert">
            {error}
          </p>
        )}

        <div className="mt-6">
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {user?.name || "Student Name"}
          </h1>
          <p className="text-sm text-ink-soft">
            {user?.email || "student@ejaztech.ai"}
          </p>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          {userProfile.bio}
        </p>

        {/* Meta tags */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-faint">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {userProfile.joinedDate}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5" />
            {user?.email}
          </span>
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;