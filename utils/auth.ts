"use server"

import bcrypt from "bcrypt"

export async function hashPassword(mdp: string): Promise<string>{
    return bcrypt.hash(mdp, 10)
}

export async function comparePassword(mdpForm: string, mdpBdd: string): Promise<boolean>{
    return bcrypt.compare(mdpForm, mdpBdd)
}