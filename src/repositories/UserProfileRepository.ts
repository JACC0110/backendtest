import { UserProfile } from "../models/UserProfile";

export class UserProfileRepository {

    async findALL(): Promise<UserProfile[]> {
        return await UserProfile.findAll();
    }

    async findById(id: number): Promise<UserProfile | null> {
        return await UserProfile.findByPk(id);
    }

    async create(userData: Partial<UserProfile>): Promise<UserProfile> {
        return await UserProfile.create(userData);
    }

    async update(id: number, userData: Partial<UserProfile>): Promise<[number]> {
        return await UserProfile.update(userData, { where: { id } });
    }

    async delete(id: number): Promise<number> {
        return await UserProfile.destroy({ where: { id } });
    }
}
