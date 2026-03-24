import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  // Clean existing data
  await prisma.comment.deleteMany();
  await prisma.article.deleteMany();
  await prisma.user.deleteMany();

  const hash = (pw: string) => bcrypt.hashSync(pw, 10);

  // Create users with different roles
  const admin = await prisma.user.create({
    data: {
      email: "admin@cms.io",
      password: hash("admin123"),
      name: "Ada Admin",
      role: "admin",
    },
  });

  const editor = await prisma.user.create({
    data: {
      email: "editor@cms.io",
      password: hash("editor123"),
      name: "Ed Editor",
      role: "editor",
    },
  });

  const author1 = await prisma.user.create({
    data: {
      email: "alice@cms.io",
      password: hash("alice123"),
      name: "Alice Author",
      role: "author",
    },
  });

  const author2 = await prisma.user.create({
    data: {
      email: "bob@cms.io",
      password: hash("bob123"),
      name: "Bob Author",
      role: "author",
    },
  });

  const reader = await prisma.user.create({
    data: {
      email: "reader@cms.io",
      password: hash("reader123"),
      name: "Ray Reader",
      role: "reader",
    },
  });

  // Create articles
  const article1 = await prisma.article.create({
    data: {
      title: "Getting Started with RBAC",
      content:
        "Role-based access control is a method of restricting system access to authorized users based on their roles.",
      published: true,
      authorId: author1.id,
    },
  });

  const article2 = await prisma.article.create({
    data: {
      title: "Advanced TypeScript Patterns",
      content:
        "TypeScript offers powerful type-level programming capabilities including conditional types and mapped types.",
      published: true,
      authorId: author1.id,
    },
  });

  const article3 = await prisma.article.create({
    data: {
      title: "Draft: Prisma Tips",
      content: "Prisma is a next-generation ORM for Node.js and TypeScript.",
      published: false,
      authorId: author2.id,
    },
  });

  const article4 = await prisma.article.create({
    data: {
      title: "Express Middleware Deep Dive",
      content:
        "Middleware functions have access to the request, response, and the next middleware function in the cycle.",
      published: true,
      authorId: author2.id,
    },
  });

  // Create comments
  await prisma.comment.createMany({
    data: [
      {
        content: "Great introduction to RBAC!",
        articleId: article1.id,
        authorId: reader.id,
      },
      {
        content: "Very helpful, thanks for writing this.",
        articleId: article1.id,
        authorId: author2.id,
      },
      {
        content: "I learned a lot from this article.",
        articleId: article2.id,
        authorId: reader.id,
      },
      {
        content: "Middleware is such an elegant pattern.",
        articleId: article4.id,
        authorId: author1.id,
      },
    ],
  });

  console.log("Seed complete:");
  console.log(`  Users: ${admin.name}, ${editor.name}, ${author1.name}, ${author2.name}, ${reader.name}`);
  console.log(`  Articles: ${article1.title}, ${article2.title}, ${article3.title}, ${article4.title}`);
  console.log("  Comments: 4");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
