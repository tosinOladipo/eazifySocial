import {
  pgTable,
  uuid,
  varchar,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq, sql } from "drizzle-orm";
import { deleteZernioProfileService } from "../zernio/profile.service";

const db = drizzle(process.env.DATABASE_URL!);



type AuthenticationType = {
  password: string;
  salt?: string;
  sessionToken?: string
};

//User Table
export const users = pgTable("users", {
    id: uuid("id").defaultRandom().primaryKey(),
    firstname: varchar("firstname", {
        length: 255,
    }).notNull(),
    lastname: varchar("lastname", {
        length: 255,
    }).notNull(),
    email: varchar("email", {
        length: 255,
    })
        .notNull()
        .unique(),

    authentication: jsonb("authentication")
    .$type<AuthenticationType>(),

    zernioId: varchar("zernioId", { length: 255 }),

    verified: boolean("verified")
        .notNull()
        .default(false),
    createdAt: timestamp("created_at")
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at")
        .defaultNow()
        .notNull(),
});

export const getUsers = () => {
    return db.select().from(users);
};

export const getUserByEmail = (email: string) => {
    return db.select().from(users).where(eq(users.email, email)).limit(1);
};

export const getUserBySessionToken = (sessionToken: string) => {
    return db
        .select()
        .from(users)
        .where(sql`${users.authentication} ->> 'sessionToken' = ${sessionToken}`);
};
    

export const getUserById = (id: string) => {
    return db.select().from(users).where(eq(users.id, id));
};

export const createUser = (firstname: string, lastname: string, email: string,authentication:AuthenticationType, verified: boolean) => {
    return db.insert(users).values({
        firstname,
        lastname,
        email,
        authentication,
        verified
    });
};

export const deleteUserById = (id: string) => {
    return db.delete(users).where(eq(users.id, id));
};

export const updateUserById = (id: string, firstname: string, lastname: string, email: string, authentication: AuthenticationType, verified: boolean) => {
    return db.update(users).set({
        firstname,
        lastname,
        email,
        authentication,
        verified
    }).where(eq(users.id, id));
};


export const addZernioIdToUser = async (userId: string, zernioId: string) => {
    const updateZernio = await db.update(users).set({
      zernioId
    }).where(eq(users.id, userId)).returning();

    if(updateZernio.length === 0){
        await deleteZernioProfileService(zernioId);
        throw new Error("Failed to update Zernio id to user");
    }
    return updateZernio;
};
