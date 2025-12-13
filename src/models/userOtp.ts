import { Model, DataTypes, Optional, Sequelize } from 'sequelize';

export interface UserOtpAttributes {
  id: string;
  user_id?: string | null;
  email?: string | null;
  otp: number;
  expires_at?: Date | null;
  is_active: boolean;
  is_deleted: boolean;
  is_used: boolean;
  created_by?: string | null;
  created_at?: Date | null;
  updated_by?: string | null;
  updated_at?: Date | null;
  deleted_by?: string | null;
  deleted_at?: Date | null;
}

export type UserOtpCreationAttributes = Optional<
  UserOtpAttributes,
  | 'id'
  | 'user_id'
  | 'email'
  | 'expires_at'
  | 'created_by'
  | 'created_at'
  | 'updated_by'
  | 'updated_at'
  | 'deleted_by'
  | 'deleted_at'
  | 'is_active'
  | 'is_deleted'
  | 'is_used'
>;

export class UserOtp
  extends Model<UserOtpAttributes, UserOtpCreationAttributes>
  implements UserOtpAttributes
{
  public id!: string;
  public user_id!: string | null;
  public email!: string | null;
  public otp!: number;
  public expires_at!: Date | null;

  public is_active!: boolean;
  public is_deleted!: boolean;
  public is_used!: boolean;

  public created_by!: string | null;
  public created_at!: Date | null;
  public updated_by!: string | null;
  public updated_at!: Date | null;
  public deleted_by!: string | null;
  public deleted_at!: Date | null;

  public static initModel(sequelize: Sequelize) {
    UserOtp.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
        },
        user_id: {
          type: DataTypes.UUID,
          allowNull: true,
        },
        email: {
          type: DataTypes.STRING(256),
          allowNull: true,
        },
        otp: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        expires_at: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        is_active: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: true,
        },
        is_deleted: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },
        is_used: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },
        created_by: { type: DataTypes.STRING, allowNull: true },
        created_at: { type: DataTypes.DATE, allowNull: true },
        updated_by: { type: DataTypes.STRING, allowNull: true },
        updated_at: { type: DataTypes.DATE, allowNull: true },
        deleted_by: { type: DataTypes.STRING, allowNull: true },
        deleted_at: { type: DataTypes.DATE, allowNull: true },
      },
      {
        sequelize,
        tableName: 'user_otp',
        timestamps: false,
      }
    );

    return UserOtp;
  }

  public static associate(models: any) {
    if (models.User) {
      UserOtp.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
    }
  }
}
