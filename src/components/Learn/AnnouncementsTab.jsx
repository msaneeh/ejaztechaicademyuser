import { Megaphone } from "lucide-react";


const AnnouncementsTab = () => (
  <div className="max-w-3xl space-y-4">
    <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4">
      <div className="flex items-center gap-2 mb-2 text-blue-400">
        <Megaphone className="h-4 w-4" />
        <span className="text-xs font-bold uppercase tracking-wider">Update</span>
        <span className="text-xs ml-auto">Nov 10, 2026</span>
      </div>
      <h3 className="text-base font-semibold text-white mb-1">New Module Added!</h3>
      <p className="text-sm text-white/70">Check out the new advanced optimization module.</p>
    </div>
  </div>
);

export default AnnouncementsTab;