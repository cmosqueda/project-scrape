import { db_client } from "../../db/db";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";

// get all users
export const getAllUsers = async () => {
  return await db_client
    .select({
      userId: users.userId,
      email: users.email,
      username: users.username,
      displayName: users.displayName,
    })
    .from(users);
};

// get user by id
export const getUserById = async (userId: string) => {
  const result = await db_client.select().from(users).where(eq(users.userId, userId)).limit(1);

  return result[0] || null;
};

// not used
export const createUser = async (data: {
  email: string;
  username: string;
  displayName?: string;
  passwordHash: string;
}) => {
  const [newUser] = await db_client.insert(users).values(data).returning({
    insertedId: users.userId,
    email: users.email,
  });

  return newUser;
};

// update user data
export const updateUser = async (userId: string, updateData: Partial<typeof users.$inferInsert>) => {
  const [updatedUser] = await db_client.update(users).set(updateData).where(eq(users.userId, userId)).returning();

  return updatedUser;
};

// delete user
export const deleteUser = async (userId: string) => {
  const [deletedUser] = await db_client
    .delete(users)
    .where(eq(users.userId, userId))
    .returning({ deletedId: users.userId });

  return deletedUser;
};
