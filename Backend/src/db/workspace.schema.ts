import {
  pgTable,
  uuid,
  timestamp,
  text,
  jsonb,
} from "drizzle-orm/pg-core";
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq } from "drizzle-orm";
import { users } from "./auth.schema";

const db = drizzle(process.env.DATABASE_URL!);

type BrandType = {
  userId: string;
  brandId: string;
};


//Workspace Table
export const workspaces = pgTable("workspaces", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
    .references(() => users.id)
    .notNull(),
    brands: jsonb("brands").$type<BrandType[]>(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
})



//Query Functions
export const getWorkspaceByUserId = (userId: string) => {
    return db.select().from(workspaces).where(eq(workspaces.userId, userId));
};

export const createWorkspace = (userId: string, brands: BrandType[]) => {
    return db.insert(workspaces).values({
        userId,
        brands,
    });
};


export const addBrandToWorkspace = (userId: string, brands: BrandType[]) => {
    return db.update(workspaces).set({
        brands,
    }).where(eq(workspaces.userId, userId));
};

export const assignOrDeleteBrandByUserId = (assignedUserId: string, brands: BrandType[]) => {

    return db.update(workspaces).set({
        brands,
    }).where(eq(workspaces.userId, assignedUserId));
};
