// server/seed.js
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "./src/config/db.js";
import { User } from "./src/models/User.js";
import { Post } from "./src/models/Post.js";

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    console.log("🧹 Clearing existing users and posts...");
    await User.deleteMany({});
    await Post.deleteMany({});

    console.log("👤 Creating sample users...");

    const passwordHash = await bcrypt.hash("password123", 10);

    const users = await User.insertMany([
      {
        username: "demoUser",
        email: "demo@example.com",
        password: passwordHash
      },
      {
        username: "writerOne",
        email: "writer1@example.com",
        password: passwordHash
      }
    ]);

    const [demoUser, writerOne] = users;

    console.log("📝 Creating sample posts...");

    const lorem =
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eget arcu nec mi placerat tristique. " +
      "Curabitur vitae mi in ligula hendrerit posuere. Suspendisse potenti. Vivamus eget mi urna. ";

    await Post.insertMany([
      {
        title: "Welcome to the Demo Blog",
        imageURL: "https://picsum.photos/seed/demo1/800/400",
        content: lorem.repeat(2),
        username: demoUser.username,
        user: demoUser._id
      },
      {
        title: "Getting Started with MERN",
        imageURL: "https://picsum.photos/seed/demo2/800/400",
        content:
          "This is a seeded article about the MERN stack. " +
          "It exists so your UI doesn’t look empty on first run. " +
          lorem,
        username: demoUser.username,
        user: demoUser._id
      },
      {
        title: "Thoughts on Clean API Design",
        imageURL: "https://picsum.photos/seed/demo3/800/400",
        content:
          "This post is written by writerOne. Use it to test search by username and ownership checks. " +
          lorem,
        username: writerOne.username,
        user: writerOne._id
      }
    ]);

    console.log("✅ Seeding complete!");
    console.log("Login test users with:");
    console.log("  emailOrUsername: demoUser   | password: password123");
    console.log("  emailOrUsername: writerOne | password: password123");

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
};

seed();
