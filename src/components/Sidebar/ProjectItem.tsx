type ProjectItemProps = {
  color: string;
  name: string;
};

export function ProjectItem( {color,name}:ProjectItemProps){
  return (
    <div className=" flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-800">
    <div className={`h-3 w-3 rounded-full ${color}`}></div>
    <p>{name}</p>
    </div>
  );
}