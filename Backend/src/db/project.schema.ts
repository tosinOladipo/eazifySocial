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
import { calendarContentType } from "../types/calendarType";

const db = drizzle(process.env.DATABASE_URL!);

export type projectType = {
  projectName: string;
  projectType: string;
};

//Projects Table
export const projects = pgTable("projects", {
    id: uuid("id").defaultRandom().primaryKey(),
    brandId: uuid("brandId")
    .references(() => brands.id)
    .notNull(),
    projectDetails: jsonb("projectDetails").$type<projectType>(),
    generatedCalendar: jsonb("generatedCalendar").$type<calendarContentType[]>(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
})


export const createCalenderProject = async (brandId: string, projectDetails: projectType, generatedCalendar: calendarContentType[]) => {
    const calendarProject = await db.insert(projects).values({
        brandId,
        projectDetails,
        generatedCalendar,
    });
    return calendarProject;
};

export const getAllProjects = async () => {
     const project = await db.select().from(projects);
     return project;
};

export const getBrandProjects = async (brandId: string) => {
    const project = await db.select().from(projects).where(eq(projects.brandId, brandId));
    return project;
};

