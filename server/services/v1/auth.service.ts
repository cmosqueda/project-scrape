import { db_client } from "../../db/db";
import { users } from "../../db/schema";
import { eq, or } from "drizzle-orm";
import { comparePassword, hashPassword } from "../../utils/hash";

// register user
export const registerUser = async (data: {
  email: string;
  username: string;
  displayName?: string;
  password: string;
}) => {
  const existingUser = await db_client
    .select()
    .from(users)
    .where(or(eq(users.email, data.email), eq(users.username, data.username)))
    .limit(1);

  if (existingUser.length > 0) {
    const isEmailConflict = existingUser[0].email === data.email;
    const message = isEmailConflict ? "Email is already in use" : "Username is already taken";

    const error: any = new Error(message);
    error.statusCode = 400;
    throw error;
  }

  const hashed = await hashPassword(data.password);

  const [newUser] = await db_client
    .insert(users)
    .values({
      email: data.email,
      username: data.username,
      displayName: data.displayName,
      passwordHash: hashed,
    })
    .returning({
      insertedId: users.userId,
      email: users.email,
      username: users.username,
    });

  return newUser;
};

// login user
export const loginUser = async (email: string, password: string) => {
  const [user] = await db_client.select().from(users).where(eq(users.email, email)).limit(1);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await comparePassword(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new Error("Password does not match");
  }

  const { passwordHash, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

// update password
