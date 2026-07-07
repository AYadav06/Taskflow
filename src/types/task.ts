export type ColumnType = "todo" | "inprogress" | "review" | "done";

export interface Task {
  id: string;
  title: string;
  column: ColumnType;
}