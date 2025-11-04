import { neon } from '@neondatabase/serverless';
import { Van } from './types';
import bcrypt from 'bcryptjs';


const sql = neon(process.env.DATABASE_URL!);

export async function getAllVans(filter?: string) {
    try {
        let vans: Record<string, any>[] = [];
        if (filter) {
            vans = await sql`SELECT * FROM vans WHERE type = ${filter}`;
        } else {
            vans = await sql`SELECT * FROM vans`;
        }

        return vans as Van[];
    } catch (error) {
        console.log(error);
        return [];
    }
}

export async function getVan(id: number) {
    try {
        const van = await sql`SELECT * FROM vans WHERE id = ${id}`;
        return van[0] as Van;

    } catch (error) {
        console.log(error);
    }
}

export async function getHostVans(ownerId: string) {
    try {
        const vans = await sql`SELECT * FROM vans WHERE owner_id = ${ownerId}`;
        return vans as Van[];
    } catch (error) {
        console.log(error);
        return [];
    }
}

export const getHostVan = async (vanId: number, ownerId: string) => {
    try {
        const van = await sql`SELECT * FROM vans WHERE id = ${vanId} AND owner_id = ${ownerId}`;
        return van[0] as Van;
    } catch (error) {
        console.log(error);
    }
}

export const createNewUser = async (clerkId: string, name: string, email: string, password: string) => {
    try {
        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await sql`
            INSERT INTO users (clerk_id, name, email, password)
            VALUES (${clerkId}, ${name}, ${email}, ${hashedPassword})
            RETURNING id;
        `
        console.log('newUser: ', newUser);
    } catch (error) {
        throw error;
    }
}