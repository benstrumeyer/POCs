import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clean slate
  await prisma.postTag.deleteMany();
  await prisma.post.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.author.deleteMany();

  // Authors
  const alice = await prisma.author.create({
    data: {
      name: "Alice Johnson",
      email: "alice@example.com",
      bio: "Full-stack developer and tech writer.",
    },
  });

  const bob = await prisma.author.create({
    data: {
      name: "Bob Smith",
      email: "bob@example.com",
      bio: "Backend engineer who loves databases.",
    },
  });

  const carol = await prisma.author.create({
    data: {
      name: "Carol Lee",
      email: "carol@example.com",
      bio: null,
    },
  });

  // Tags
  const tagTS = await prisma.tag.create({ data: { name: "typescript" } });
  const tagNode = await prisma.tag.create({ data: { name: "node" } });
  const tagPrisma = await prisma.tag.create({ data: { name: "prisma" } });
  const tagSQL = await prisma.tag.create({ data: { name: "sql" } });
  const tagDevOps = await prisma.tag.create({ data: { name: "devops" } });

  // Posts
  const post1 = await prisma.post.create({
    data: {
      title: "Getting Started with Prisma",
      content:
        "Prisma is an ORM that makes database access easy and type-safe...",
      published: true,
      authorId: alice.id,
    },
  });

  const post2 = await prisma.post.create({
    data: {
      title: "Advanced TypeScript Patterns",
      content:
        "Let's explore some advanced TS patterns: discriminated unions, conditional types...",
      published: true,
      authorId: alice.id,
    },
  });

  const post3 = await prisma.post.create({
    data: {
      title: "SQL Fundamentals You Should Know",
      content:
        "Even with ORMs, understanding raw SQL is essential for any backend engineer...",
      published: true,
      authorId: bob.id,
    },
  });

  const post4 = await prisma.post.create({
    data: {
      title: "My Draft Post",
      content: "This is a work in progress...",
      published: false,
      authorId: bob.id,
    },
  });

  const post5 = await prisma.post.create({
    data: {
      title: "CI/CD Pipelines for Node Apps",
      content:
        "Setting up continuous integration and deployment for your Node.js applications...",
      published: true,
      authorId: carol.id,
    },
  });

  // Post-Tag associations
  await prisma.postTag.createMany({
    data: [
      { postId: post1.id, tagId: tagPrisma.id },
      { postId: post1.id, tagId: tagNode.id },
      { postId: post1.id, tagId: tagSQL.id },
      { postId: post2.id, tagId: tagTS.id },
      { postId: post3.id, tagId: tagSQL.id },
      { postId: post3.id, tagId: tagNode.id },
      { postId: post4.id, tagId: tagNode.id },
      { postId: post5.id, tagId: tagNode.id },
      { postId: post5.id, tagId: tagDevOps.id },
    ],
  });

  console.log("Seed complete: 3 authors, 5 posts, 5 tags");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
