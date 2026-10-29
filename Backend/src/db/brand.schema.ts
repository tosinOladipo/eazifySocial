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

const db = drizzle(process.env.DATABASE_URL!);




type BrandInfoType = {
  brandName: string;
  website?: string;
  description?: string;
  targetAudience?: string;
  productServices?: string;
  industry?: string;
  country?:string;
};

type BrandKitType = {
    logo?: string;
    primaryFont?: string;
    secondaryFont?: string;
    primaryColor?: string;
    secondaryColor?: string;      
}


//Brand Table
export const brands = pgTable("brands", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
    .references(() => users.id)
    .notNull(),
    brandInfo: jsonb("brandInfo").$type<BrandInfoType>(),
    brandKit: jsonb("brandKit").$type<BrandKitType>(),
    brandImgUrls: text("brandImgUrl").array(),
    zernioId: varchar("zernioId", { length: 255 }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
})


export const getAllBrands = () => {
    return db.select().from(brands);
};

export const getBrandById = (id: string) => {
    return db.select().from(brands).where(eq(brands.id, id));
};

export const getBrandByUserId = (userId: string) => {
    return db.select().from(brands).where(eq(brands.userId, userId));
};

export const createBrand = (userId: string, brandInfo: BrandInfoType, zernioId: string) => {
    return db.insert(brands).values({
        userId,
        brandInfo,
        zernioId
    });
};

export const updateBrandInfoById = (id: string, brandInfo: BrandInfoType) => {
    return db.update(brands).set({
        brandInfo,
    }).where(eq(brands.id, id));
};


export const updateBrandKitById = (id: string, brandKit: BrandKitType) => {
    return db.update(brands).set({
        brandKit,
    }).where(eq(brands.id, id));
};


export const updateBrandImageById = (id: string, brandImgUrls: string[]) => {
    return db.update(brands).set({
        brandImgUrls,
    }).where(eq(brands.id, id));
};

export const updateZernioProfileId = (id: string, zernioId: string) => {
    return db.update(brands).set({
        zernioId,
    }).where(eq(brands.id, id));
};


export const deleteBrandById = (id: string) => {
    return db.delete(brands).where(eq(brands.id, id));
};