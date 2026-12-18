import dataSource from "./cli-data-source";
import { User } from "./entities/user";
import { Application } from "./entities/application";
import type { ApplicationStatus } from "../lib/constants";

const COMPANIES = [
  "Acme Software", "Globex", "Initech", "Umbrella Labs", "Hooli",
  "Stark Digital", "Wayne Tech", "Soylent Apps", "Vandelay Systems",
  "Pied Piper", "Cyberdyne", "Tyrell Cloud", "Wonka Data",
];
const POSITIONS = [
  "Junior Full-Stack Developer", "Frontend Developer", "Backend Developer",
  "DevOps Engineer", "Software Developer", "QA Analyst",
];

function daysAgo(n: number) {
  return new Date(Date.now() - n * 24 * 60 * 60 * 1000);
}

async function seed() {
  await dataSource.initialize();
  const users = dataSource.getRepository(User);
  const apps = dataSource.getRepository(Application);

  // Start fresh. Deleting the user also deletes their applications (CASCADE).
  await users.delete({ email: "demo@example.com" });

  const user = await users.save(
    users.create({
      email: "demo@example.com",
      passwordHash: "placeholder-not-a-real-hash",
    }),
  );

  const rows = Array.from({ length: 25 }, (_, i) => {
    const age = 1 + i * 2; // from 1 to 49 days ago
    const status: ApplicationStatus =
      i % 5 === 0 ? "interview" : i % 7 === 0 ? "rejected" : i === 3 ? "offer" : "applied";

    return apps.create({
      userId: user.id,
      company: COMPANIES[i % COMPANIES.length],
      position: POSITIONS[i % POSITIONS.length],
      jobUrl: i % 3 === 0 ? null : `https://example.com/jobs/${i}`,
      notes: i % 4 === 0 ? "Referred by a friend" : null,
      status,
      appliedAt: daysAgo(age).toISOString().slice(0, 10),
      statusUpdatedAt: daysAgo(age),
    });
  });

  await apps.save(rows);
  console.log(`Seeded ${user.email} with ${rows.length} applications`);
  await dataSource.destroy();
}

seed().catch(async (err) => {
  console.error(err);
  await dataSource.destroy().catch(() => {});
  process.exit(1);
});