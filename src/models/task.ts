import { Model, DataTypes, Optional, Sequelize } from 'sequelize';

export interface TaskAttributes {
  id: string;
  assignId?: string | null;
  relatedToId?: string | null;
  title?: string | null;
  taskType?: string | null;
  description?: string | null;
  status?: string | null;
  priority?: string | null;
  dueDate?: Date | null;
  reminderDate?: Date | null;
  created_by?: string | null;
  created_at?: Date | null;
  updated_by?: string | null;
  updated_at?: Date | null;
  deleted_by?: string | null;
  deleted_at?: Date | null;
  is_deleted: boolean;
}

export type TaskCreationAttributes = Optional<TaskAttributes, 'id'>;

export class Task
  extends Model<TaskAttributes, TaskCreationAttributes>
  implements TaskAttributes
{
  public id!: string;
  public assignId!: string | null;
  public relatedToId!: string | null;
  public title!: string | null;
  public taskType!: string | null;
  public description!: string | null;
  public status!: string | null;
  public priority!: string | null;
  public dueDate!: Date | null;
  public reminderDate!: Date | null;
  public created_by?: string | null;
  public created_at?: Date | null;
  public updated_by?: string | null;
  public updated_at?: Date | null;
  public deleted_by?: string | null;
  public deleted_at?: Date | null;
  public is_deleted!: boolean;

  public static initModel(sequelize: Sequelize) {
    Task.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
          allowNull: false,
          field: 'id',
        },
        assignId: {
          type: DataTypes.UUID,
          allowNull: true,
          field: 'assign_id',
        },
        relatedToId: {
          type: DataTypes.UUID,
          allowNull: true,
          field: 'related_to_id',
        },
        title: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'title',
        },
        taskType: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'task_type',
        },
        description: {
          type: DataTypes.TEXT,
          allowNull: true,
          field: 'description',
        },
        status: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'status',
        },
        priority: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'priority',
        },
        dueDate: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'due_date',
        },
        reminderDate: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'reminder_date',
        },
        created_by: { type: DataTypes.STRING, allowNull: true, field: 'created_by' },
        created_at: { type: DataTypes.DATE, allowNull: true, field: 'created_at' },
        updated_by: { type: DataTypes.STRING, allowNull: true, field: 'updated_by' },
        updated_at: { type: DataTypes.DATE, allowNull: true, field: 'updated_at' },
        deleted_by: { type: DataTypes.STRING, allowNull: true, field: 'deleted_by' },
        deleted_at: { type: DataTypes.DATE, allowNull: true, field: 'deleted_at' },
        is_deleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
      },
      {
        sequelize,
        tableName: 'tasks',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        paranoid: false,
      }
    );

    return Task;
  }

  public static associate(models: any) {
    
  }
}
