import { User } from "../models/User";

export class UserRepository {

    async findALL(): Promise<User[]> {
        return await User.findAll({ include: [User.associations.profile] });
    }

    async findById(id: number): Promise<User | null> {
        return await User.findByPk(id, { include: [User.associations.profile] });
    }

    async findByIdRequestParams(id: number): Promise<User | null> {
        return await this.findById(id);
    }

    async login(username: string, password: string): Promise<User | null> {
        return await User.findOne({
            where: { username, password },
            include: [User.associations.profile]
        });
    }

    async create(userData: Partial<User>): Promise<User> {
        return await User.create(userData);
    }

    async update(id: number, userData: Partial<User>): Promise<[number]> {
        return await User.update(userData, { where: { id } });
    }

    async delete(id: number): Promise<number> {
        return await User.destroy({ where: { id } });
    }
}
