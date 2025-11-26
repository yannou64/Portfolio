"use server";

import { Lucia } from "lucia";
import { BetterSqlite3Adapter } from "@lucia-auth/adapter-sqlite";
import { getDb } from "./db";
import { cookies } from "next/headers";

//connection à la bdd
const db = getDb();

// Initialisation de la liaison entre sqlite et lucia
const adapter = new BetterSqlite3Adapter(db, {
  user: "users",
  session: "sessions",
});

const lucia = new Lucia(adapter, {
  sessionCookie: {
    expires: false,
    attributes: {
      secure: process.env.NODE_ENV === "production",
    },
  },
});

// Méthode pour créer une session
export async function createSession(userId: string) {
  const session = await lucia.createSession(userId, {});
  const sessionCookie = lucia.createSessionCookie(session.id);
  const cookieStore = await cookies();
  cookieStore.set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes);
}

// Méthode pour vérifier si l'utilisateur est authentifié et à une session valide
export async function verifyAuth() {
  // On cherche si la requête reçu a un cookie créé par lucia
  const sessionCookie = (await cookies()).get(lucia.sessionCookieName);
  if (!sessionCookie) {
    return {
      user: null,
      session: null,
    };
  }

  // On récupère la valeur du cookie qui correspond à une sessionId
  const sessionId = sessionCookie.value;
  if (!sessionId) {
    return {
      use: null,
      session: null,
    };
  }

  // On vérifie si la session est toujours valide, si oui on réupère un objet qui contient le user: User et la session: Session sinon user: null et session: null
  const result = await lucia.validateSession(sessionId);

  // On rafraichit le cookie si la session est validé, le try est utile pour éviter une erreur (doc lucia)
  try {
    if (result.session && result.session.fresh) {
      const sessionCookie = lucia.createSessionCookie(result.session.id);
      const cookieStore = await cookies();
      cookieStore.set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes);
    }
    if (!result.session) {
      const sessionCookie = lucia.createBlankSessionCookie();
      const cookieStore = await cookies();
      cookieStore.set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes);
    }
  } catch {}

  // On retourne le user et la session dans result
  return result;
}
