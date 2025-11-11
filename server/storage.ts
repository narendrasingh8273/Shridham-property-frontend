import { type User, type InsertUser, users } from "@shared/schema"; // <-- Import the 'users' table
import "dotenv/config"; // <-- Make sure environment variables are loaded
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { eq } from "drizzle-orm";

// The interface stays the same
export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

/**
 * DrizzleStorage is a class that implements the IStorage interface
 * using a real PostgreSQL database via Drizzle.
 */
export class DrizzleStorage implements IStorage {
  private db;

  constructor() {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is not set");
    }

    // Connect to your Neon database
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });

    // Initialize Drizzle with the pool and your schema
    this.db = drizzle(pool, { schema: { users } });
  }

  async getUser(id: string): Promise<User | undefined> {
    // Drizzle query to find a user by ID
    return this.db.query.users.findFirst({
      where: eq(users.id, id),
    });
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    // Drizzle query to find a user by username
    return this.db.query.users.findFirst({
      where: eq(users.username, username),
    });
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    // Drizzle query to insert a new user and return it
    // The database will auto-generate the ID
    const [newUser] = await this.db
      .insert(users)
      .values(insertUser)
      .returning();

    return newUser;
  }
}

// Export the new DrizzleStorage instance
export const storage = new DrizzleStorage();