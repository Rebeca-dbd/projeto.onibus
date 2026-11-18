import { prisma } from "../src/prisma";
import bcrypt from "bcryptjs";

async function main() {
  const passwordHash = await bcrypt.hash("123456", 10);

  await prisma.user.upsert({
    where: { email: "admin@email.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@email.com",
      passwordHash,
      role: "ADMIN",
    },
  });

  console.log("Seed executada com sucesso");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
  