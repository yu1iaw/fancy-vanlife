'use server'

import { createNewUser } from '@/lib/server-utils';


export async function addNewUserToDB(userId: string | null, name: string, email: string, password: string) {
    if (!userId) return;

    createNewUser(userId, name, email, password);
}
