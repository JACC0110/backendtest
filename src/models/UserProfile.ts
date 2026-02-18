import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { User } from './User';

@Table({
    tableName: 'user_profile',
    timestamps: false
})
export class UserProfile extends Model {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true
    })
    declare id: number;

    @Column({
        type: DataType.STRING(50),
        allowNull: false
    })
    bio!: string;

    @Column({
        type: DataType.STRING(20),
        allowNull: false
    })
    phone!: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        unique: true
    })
    userId!: number;

    @BelongsTo(() => User)
    user!: User;
}
