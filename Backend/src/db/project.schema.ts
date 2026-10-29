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




type CalendarContentType = {
  id: string;
    date: string;
    day: string;
    contentFormat:string;
    contentPillar: string;
    headlineCopy: string;
    bodyText: string;
    carouselSlides: {
        carouselHeadline: string;
        carouselBodyText: string;
    }[];
    reelScenes: {
        visual: string;
        textOnScreen: string;
    }[];
    caption: string;
    callToAction: string;
    hashtags: string;
};



//Projects Table
export const projects = pgTable("projects", {
    id: uuid("id").defaultRandom().primaryKey(),
    brandId: uuid("brandId")
    .references(() => brands.id)
    .notNull(),
    projectName: varchar("projectName", { length: 255 }).notNull(),
    projectType: varchar("projectType", { length: 255 }).notNull(),
    generatedCalendar: jsonb("generatedCalendar").$type<CalendarContentType[]>(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
})


export const createProject = (brandId: string, projectName: string, projectType: string, generatedCalendar: CalendarContentType[]) => {
    return db.insert(projects).values({
        brandId,
        projectName,
        projectType,
        generatedCalendar,
    });
};

export const getAllProjects = () => {
    return db.select().from(projects);
};

export const getProjectById = (id: string) => {
    return db.select().from(projects).where(eq(projects.id, id));
};

export const getProjectByBrandId = (brandId: string) => {
    return db.select().from(projects).where(eq(projects.brandId, brandId));
};

export const updateProjectNameById = (id: string, projectName: string) => {
    return db.update(projects).set({
        projectName,
    }).where(eq(projects.id, id));
};

export const updateProjectGeneratedCalenderById = (id: string, generatedCalendar: CalendarContentType[]) => {
    return db.update(projects).set({
        generatedCalendar,
    }).where(eq(projects.id, id));
};

export const deleteProjectById = (id: string) => {
    return db.delete(projects).where(eq(projects.id, id));
};