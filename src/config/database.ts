import { Sequelize } from "sequelize-typescript";
import { User } from "../models/User";
import { UserProfile } from "../models/UserProfile";
import { Post } from "../models/Post";

export const sequelize = new Sequelize({
    database: process.env.DB_NAME || "mydb",
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "password",
    host: process.env.DB_HOST || "db",
    port: Number(process.env.DB_PORT) || 5432,
    dialect: "postgres",
    models: [User, UserProfile, Post], 
});
