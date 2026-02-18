import { User } from "../models/User";
import { UserRepository } from "../repositories/UserRepository";
import { UserServices } from "./UserService";

export class UserServiceImpl implements UserServices {

    private userRepository: UserRepository;

    constructor() {
        this.userRepository = new UserRepository();
    }

    async findAll(): Promise<User[]> {
        return await this.userRepository.findALL();
    }

    async findById(id: number): Promise<User | null> {
        return await this.userRepository.findById(id);
    }

    async findByIdRequestParams(id: number): Promise<User | null> {
        return await this.userRepository.findByIdRequestParams(id);
    }

    async login(username: string, password: string): Promise<User | null> {
        return await this.userRepository.login(username, password);
    }

    async create(userData: Partial<User>): Promise<User> {
        return await this.userRepository.create(userData);
    }

    async update(id: number, userData: Partial<User>): Promise<User | null> {
        const updatedRows = await this.userRepository.update(id, userData);
        if (updatedRows[0] === 0) return null;
        return await this.findById(id);
    }

    async delete(id: number): Promise<boolean> {
        const deletedRows = await this.userRepository.delete(id);
        return deletedRows > 0;
    }
}
