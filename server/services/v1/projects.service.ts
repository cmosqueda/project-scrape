import { db_client } from "../../db/db";
import { projects } from "../../db/schema";
import { eq } from "drizzle-orm";

// get all projects
export const getAllProjects = async () => {
  return await db_client.select().from(projects);
};

// get project by id
export const getProjectById = async (projectId: string) => {
  const result = await db_client.select().from(projects).where(eq(projects.projectId, projectId)).limit(1);

  return result[0] || null;
};

// create new project
export const createProject = async (data: { name: string; targetUrl: string }) => {
  const [newProject] = await db_client.insert(projects).values(data).returning({
    insertedId: projects.projectId,
    name: projects.name,
  });

  return newProject;
};

// delete project
export const deleteProject = async (projectId: string) => {
  const [deletedProject] = await db_client.delete(projects).where(eq(projects.projectId, projectId)).returning({
    deletedId: projects.projectId,
    name: projects.name,
    targetUrl: projects.targetUrl,
  });

  return deletedProject;
};
