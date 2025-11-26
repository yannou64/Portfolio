"use server";

import { getDb } from "../db";
import { user } from "./types/user";
import { generateIdFromEntropySize } from "lucia";

export async function createUser({
  identifiant,
  mdp,
}: user): Promise<{ message: string; status: number; userId?: string}> {
  console.log("createUser")
  // connection à la bdd
  const db = getDb();

  // génération d'un id unique
  const newId = generateIdFromEntropySize(10)

  //création du user
  const isUserCreate = db
    .prepare("INSERT INTO users (id, identifiant, mdp) VALUES (?, ?, ?)")
    .run(newId, identifiant, mdp);

  if (!isUserCreate) {
    return { 
      message: "Erreur dans la création du user", 
      status: 500 };
  }
  return {
    message: "User créé avec succés",
    status: 200,
    userId: newId
  };
}

export async function isIdentifiantExist({ identifiant }: user): Promise<{ message: string; status: number }> {
  console.log("isIdentifiantExist")
  const db = getDb();
  const userDb = db
    .prepare("SELECT * FROM users WHERE identifiant = ?")
    .get(identifiant) as user | null;

  if (!userDb) {
    return {
      message:"L'identifiant n'existe pas dans la bdd", 
      status: 404
    };
  }
  return {
    message: "L'identifiant est déjà présente dans la bdd",
    status: 409
  };
}
