import { Request, Response } from "express";
import { UserProfileServiceImpl } from "../services/UserProfileServiceImpl";

export class UserProfileController {
    private userProfileService: UserProfileServiceImpl;

    constructor() {
        this.userProfileService = new UserProfileServiceImpl();
    }

    // Crear perfil para un usuario específico
    async create(req: Request, res: Response) {
        try {
            const userId = Number(req.params.userId); // ID del usuario al que se le asigna el perfil
            const profileData = req.body;

            const profile = await this.userProfileService.create(profileData, userId);

            res.status(201).json({
                message: "Perfil creado correctamente",
                profile
            });
        } catch (error: any) {
            res.status(500).json({
                message: "Error creando perfil",
                error: error.message
            });
        }
    }

    // Obtener todos los perfiles
    async findAll(req: Request, res: Response) {
        try {
            const profiles = await this.userProfileService.findAll();
            res.status(200).json(profiles);
        } catch (error: any) {
            res.status(500).json({
                message: "Error al obtener perfiles",
                error: error.message
            });
        }
    }

    // Obtener perfil por ID
    async findById(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const profile = await this.userProfileService.findById(id);
            if (!profile) return res.status(404).json({ message: "Perfil no encontrado" });
            res.status(200).json(profile);
        } catch (error: any) {
            res.status(500).json({
                message: "Error al obtener perfil",
                error: error.message
            });
        }
    }

    // Actualizar perfil
    async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const updatedProfile = await this.userProfileService.update(id, req.body);
            if (!updatedProfile) return res.status(404).json({ message: "Perfil no encontrado" });
            res.status(200).json({ message: "Perfil actualizado", profile: updatedProfile });
        } catch (error: any) {
            res.status(500).json({
                message: "Error actualizando perfil",
                error: error.message
            });
        }
    }

    // Eliminar perfil
    async delete(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const deleted = await this.userProfileService.delete(id);
            if (!deleted) return res.status(404).json({ message: "Perfil no encontrado" });
            res.status(200).json({ message: "Perfil eliminado correctamente" });
        } catch (error: any) {
            res.status(500).json({
                message: "Error eliminando perfil",
                error: error.message
            });
        }
    }
}
