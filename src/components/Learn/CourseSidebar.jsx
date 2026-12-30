import { X } from "lucide-react";
import CurriculumList from "@/pages/learn/CurriculumList";

const SidebarContent = (props) => <CurriculumList {...props} />;

const DesktopSidebar = ({ collapsed, onToggle, ...props }) => {
  return (
    <aside 
      className={`
        hidden shrink-0 border-l border-white/10 bg-[#141414] transition-all duration-300 ease-in-out lg:flex flex-col
        ${collapsed ? "w-0 border-l-0 overflow-hidden" : "w-80"}
      `}
    >
      {!collapsed && (
        <>
          <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
            <h2 className="text-sm font-semibold text-white">Course Content</h2>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white/10 hover:[&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full">
            <SidebarContent {...props} />
          </div>
        </>
      )}
    </aside>
  );
}

const MobileSidebar = ({ open, onClose, ...props }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm lg:hidden">
      <div className="h-full w-80 max-w-[85vw] bg-[#141414] shadow-2xl flex flex-col">
        <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
          <h2 className="text-sm font-semibold text-white">Course Content</h2>
          <button 
            onClick={onClose} 
            className="rounded-md p-1 text-white/50 hover:bg-white/10 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full">
          <SidebarContent {...props} />
        </div>
      </div>
    </div>
  );
}

export { DesktopSidebar, MobileSidebar }