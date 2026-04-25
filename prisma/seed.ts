import bcrypt from 'bcryptjs';
import { PrismaClient, DealStage, TaskStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('admin1234', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      fullName: 'CRM Admin',
      passwordHash
    }
  });

  const company = await prisma.company.upsert({
    where: { name: 'Acme Inc' },
    update: {},
    create: { name: 'Acme Inc', website: 'https://acme.example' }
  });

  const contact = await prisma.contact.create({
    data: {
      firstName: 'Taylor',
      lastName: 'Smith',
      email: 'taylor@acme.example',
      title: 'Head of Operations',
      companyId: company.id
    }
  });

  const deal = await prisma.deal.create({
    data: {
      name: 'Acme Expansion 2026',
      stage: DealStage.QUALIFIED,
      valueCents: 750000,
      ownerId: admin.id,
      companyId: company.id
    }
  });

  await prisma.task.create({
    data: {
      title: 'Schedule demo with Taylor',
      ownerId: admin.id,
      contactId: contact.id,
      dealId: deal.id,
      status: TaskStatus.TODO
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
