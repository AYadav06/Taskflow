
type SidebarItemProps={
icon:React.ReactNode,
title:String,
active?:Boolean,

}

export function SidebarItem({
  icon,
  title,
  active = false,
}: SidebarItemProps) {
  return (
    <button
      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
        active
          ? "bg-violet-600"
          : "hover:bg-slate-800"
      }`}
    >
      {icon}
      <span>{title}</span>
    </button>
  );
}

