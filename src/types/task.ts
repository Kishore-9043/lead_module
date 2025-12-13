export interface CreateTaskDTO {
  assignId?: string | null;
  relatedToId?: string | null;
  title?: string | null;
  taskType?: string | null;
  description?: string | null;
  status?: string | null;
  priority?: string | null;
  dueDate?: Date | null;
  reminderDate?: Date | null;
}