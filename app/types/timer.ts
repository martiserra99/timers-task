export interface Timer {
  id: string;
  name: string;
  status: Status;
  initial: string;
  remaining: string;
}

export type Status = "active" | "stopped" | "finished";
