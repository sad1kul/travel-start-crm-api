import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: { name: 'admin' },
  });

  const agentRole = await prisma.role.upsert({
    where: { name: 'agent' },
    update: {},
    create: { name: 'agent' },
  });

  await prisma.user.upsert({
    where: { email: 'admin@travelcrm.test' },
    update: {},
    create: {
      email: 'admin@travelcrm.test',
      password: await hash('admin123', 10),
      firstName: 'Ada',
      lastName: 'Admin',
      role: { connect: { id: adminRole.id } },
    },
  });

  await prisma.user.upsert({
    where: { email: 'agent@travelcrm.test' },
    update: {},
    create: {
      email: 'agent@travelcrm.test',
      password: await hash('agent123', 10),
      firstName: 'Alex',
      lastName: 'Agent',
      role: { connect: { id: agentRole.id } },
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
