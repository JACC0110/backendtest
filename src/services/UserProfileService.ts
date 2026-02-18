import { UserProfile } from "../models/UserProfile";

export interface UserProfileService {
    findAll(): Promise<UserProfile[]>;
    findById(id: number): Promise<UserProfile | null>;
    create(userData: Partial<UserProfile>, userId: number): Promise<UserProfile>;
    update(id: number, userData: Partial<UserProfile>): Promise<UserProfile | null>;
    delete(id: number): Promise<boolean>;
}
