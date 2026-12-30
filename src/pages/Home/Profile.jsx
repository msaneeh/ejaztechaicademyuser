import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Award,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

import { userProfile, certificates } from "@/mockData/profileData";
import ProfileHeader from "@/components/Profile/ProfileHeader";
import ProfileStats from "@/components/Profile/ProfileStats";

const Profile = () => {
  const { user } = useAuth();

  const handleAvatarChange = async (file) => {
  const formData = new FormData();
  formData.append("avatar", file);

  const res = await fetch("/api/user/avatar", {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Upload failed");

  const { avatarUrl } = await res.json();
  setUser((prev) => ({ ...prev, avatar: avatarUrl }));
};


  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-12">
      {/* ---------------- Header / Cover ---------------- */}
     <ProfileHeader
  user={user}
  userProfile={userProfile}
  onAvatarChange={handleAvatarChange}
/>

      {/* ---------------- Stats Grid ---------------- */}
      <ProfileStats certificates={certificates} />

      {/* ---------------- Certificates ---------------- */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            Earned Certificates
          </h2>
        </div>
        
        {certificates.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="
                  flex items-start gap-4 rounded-2xl border border-ink-line
                  bg-surface p-5 transition hover:border-ink/20
                "
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{cert.course}</h3>
                  <p className="mt-1 text-xs text-ink-soft">Issued: {cert.date}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-ink-faint">
                    ID: {cert.code}
                  </p>
                  <Link
                    to={`/verify/${cert.code}`}
                    className="mt-3 inline-block text-xs font-medium text-ink hover:underline"
                  >
                    View Certificate →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-soft">No certificates earned yet. Keep learning!</p>
        )}
      </section>
    </div>
  );
}

export default Profile;