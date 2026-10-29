import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  jsonb,
  text,
} from "drizzle-orm/pg-core";
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq } from "drizzle-orm";
import { users } from "./auth.schema";
import { brands } from "./brand.schema";

const db = drizzle(process.env.DATABASE_URL!);


type PillarInfoType = {
  pillarTitle: string;
  pillarObjective: string;
};


//Pillar Table
export const pillars = pgTable("pillars", {
    id: uuid("id").defaultRandom().primaryKey(),
    brandId: uuid("brandId")
    .references(() => brands.id)
    .notNull(),
    pillarInfo: jsonb("pillar_info").$type<PillarInfoType[]>(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
})


//Query Functions
export const getPillarByBrandId = (brandId: string) => {
    return db.select().from(pillars).where(eq(pillars.brandId, brandId));
};

export const createPillar = (brandId: string, pillarInfo: PillarInfoType[]) => {
    return db.insert(pillars).values({
        brandId,
        pillarInfo,
    });
};


export const updatePillarByBrandId = (brandId: string, pillarInfo: PillarInfoType[]) => {
    return db.update(pillars).set({
        pillarInfo,
    }).where(eq(pillars.brandId, brandId));
};

