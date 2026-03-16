import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Seeds the database with a test user and demo project.
// Reference: docs/sdlc-phases/phase6_flows.md FLOW-002 step 10

async function main() {
  console.log('Seeding database...');

  // Create test user
  const passwordHash = await bcrypt.hash('testpassword', 12);
  const user = await prisma.user.upsert({
    where: { email: 'test@flowmind.app' },
    update: {},
    create: {
      email: 'test@flowmind.app',
      passwordHash,
      profileType: 'individual',
      profile: {
        name: 'Test User',
        title: 'Full-Stack Developer',
        location: 'Islamabad, Pakistan',
        techStack: ['Next.js', 'Node.js', 'Flutter', 'PostgreSQL'],
      },
      isOnboardingComplete: true,
    },
  });

  console.log(`Created user: ${user.email}`);

  // Create demo project
  const project = await prisma.project.create({
    data: {
      userId: user.id,
      name: 'PostPilot — Demo',
      clientName: 'Demo Client',
      color: '#534AB7',
      status: 'delivered',
      isDemo: true,
      projectBrain: 'Demo project brain — this is a pre-loaded example project showing what FlowMind produces.',
    },
  });

  // Create iteration
  const iteration = await prisma.iteration.create({
    data: {
      projectId: project.id,
      version: '1.0',
      name: 'Initial',
      status: 'delivered',
    },
  });

  // Create 8 completed phases
  const phaseNames = [
    'Discovery', 'Feature Extraction', 'Scope & MVP', 'User Stories',
    'Wireframes', 'Flow Documentation', 'Architecture', 'Sprint Planning',
  ];

  for (let i = 0; i < 8; i++) {
    await prisma.phase.create({
      data: {
        iterationId: iteration.id,
        phaseNumber: i + 1,
        name: phaseNames[i],
        status: 'completed',
        handoffCriteria: { items: [{ text: 'Demo completed', met: true }], allMet: true },
        completedAt: new Date(),
      },
    });
  }

  console.log(`Created demo project: ${project.name} with 8 phases`);
  console.log('Seed complete.');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
