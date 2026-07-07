export const ProjectColors = {
  violet: "bg-violet-500",
  red: "bg-red-500",
  green: "bg-green-400",
  pink: "bg-pink-500",
  blue: "bg-blue-500",
} as const;

export type Project = {
  id: string;
  name?: string;
  color: ProjectColor;
};
export type ProjectColor =
  (typeof ProjectColors)[keyof typeof ProjectColors];