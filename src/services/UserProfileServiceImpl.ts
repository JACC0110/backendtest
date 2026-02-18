import { UserProfile } from "../models/UserProfile";
import { UserProfileRepository } from "../repositories/UserProfileRepository";
import { UserRepository } from "../repositories/UserRepository";
import { UserProfileService } from "./UserProfileService";

export class UserProfileServiceImpl implements UserProfileService {

    private userProfileRepository: UserProfileRepository;
    private userRepository: UserRepository;

    constructor() {
        this.userProfileRepository = new UserProfileRepository();
        this.userRepository = new UserRepository();
    }

    async findAll(): Promise<UserProfile[]> {
        return await this.userProfileRepository.findALL();
    }

    async findById(id: number): Promise<UserProfile | null> {
        return await this.userProfileRepository.findById(id);
    }

    async create(userData: Partial<UserProfile>, userId: number): Promise<UserProfile> {
        const user = await this.userRepository.findById(userId);
        if (!user) throw new Error("Usuario no encontrado");

        userData.userId = user.id;
        return await this.userProfileRepository.create(userData);
    }

    async update(id: number, userData: Partial<UserProfile>): Promise<UserProfile | null> {
        const updatedRows = await this.userProfileRepository.update(id, userData);
        if (updatedRows[0] === 0) return null;
        return await this.findById(id);
    }

    async delete(id: number): Promise<boolean> {
        const deletedRows = await this.userProfileRepository.delete(id);
        return deletedRows > 0;
    }
}
