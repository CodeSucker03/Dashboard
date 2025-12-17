export interface LeaveRequestItem {
  CreatedAt: Date;
  Reason: string;
  RequestId: string;
  CreatedBy: string;
  EmployeeId: string;
  LeaveType: string;
  StartDate: string;
  EndDate: string;
  Status: string;
  TimeSlot: string;
}

export interface LeaveRequestForm {
  LeaveType: string;
  StartDate: string;
  EndDate: string;
  Reason: string;
  TimeSlot: string;
  TimeSlotIndex: number;
}

export interface FieldValueHelpItem {
  FieldKey: string;
  FieldValue: string;
  FieldName: string;
}

export interface ProcessFlowNode {
  id: string;
  lane: string;
  title: string;
  titleAbbreviation?: string;
  children?: number[];              // child node IDs
  isTitleClickable?: boolean;
  state?: "Positive" | "Negative" | "Neutral" | "Planned" | "Critical";
  stateText?: string;
  texts?: string[];
}

export interface ProcessFlowData {
  Nodes: ProcessFlowNode[];
}

export interface UserReview {
  user: string;                 // Name of the reviewer
  userPic?: string;             // Optional picture path
  rating: number;               // Rating (e.g., 1–10 or 1–5)
  quote?: string;               // Review text
  date: string;                 // Could be "YYYY-MM-DD" or "now"
  template?: boolean;           // Flag for placeholder/template data
}
